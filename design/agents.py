"""Prepare Ithaca agent calls and summarise optional Codex exec JSONL. No model calls."""

import argparse
import json
import re
import sys
import tomllib
from pathlib import Path

ROLES = Path(__file__).resolve().parents[1] / ".codex" / "agents"


def spawn(role, task, message):
    settings = tomllib.loads((ROLES / f"ithaca_{role}.toml").read_text())
    return dict(task_name=task, fork_turns="none", model=settings["model"],
                reasoning_effort=settings["model_reasoning_effort"],
                message=settings["developer_instructions"].strip() + "\n\n" + message)


def usage(lines):
    # One exec stream per invocation. Cached input is included in input.
    fields = ("input_tokens", "cached_input_tokens", "output_tokens")
    totals = dict.fromkeys(fields, 0)
    completed = 0
    pending = failed = False
    for line in lines:
        if not line.strip():
            continue
        event = json.loads(line)
        kind = event.get("type")
        if kind == "turn.started":
            pending = True
        elif kind == "turn.failed":
            failed = True
        elif kind == "turn.completed":
            completed += 1
            pending = False
            counts = event.get("usage") or {}
            for field in fields:
                value = counts.get(field)
                if type(value) is not int or value < 0:
                    totals[field] = None
                elif totals[field] is not None:
                    totals[field] += value
    if not completed:
        return "partial · 0 completed turns · usage unavailable"
    parts = [str(totals[k]) if totals[k] is not None else "unavailable" for k in fields]
    status = "partial" if pending or failed or None in totals.values() else "completed"
    return f"{status} · turns {completed} · input {parts[0]} · cached {parts[1]} · output {parts[2]}"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=["builder", "reviewer", "player", "usage"])
    parser.add_argument("task", nargs="?", help="unique task name")
    parser.add_argument("message", nargs="?", help="assignment for this visit or review")
    args = parser.parse_args()
    if args.mode == "usage":
        if args.task is not None:
            parser.error("Pipe one Codex exec JSONL stream to usage on stdin")
        print(usage(sys.stdin))
    else:
        if not args.message or not re.fullmatch("[a-z0-9_]+", args.task or ""):
            parser.error("Provide a lowercase task name and an assignment")
        print(json.dumps(spawn(args.mode, args.task, args.message), ensure_ascii=False))
