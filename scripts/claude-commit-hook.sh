#!/usr/bin/env bash
# Claude Code PreToolUse hook: before a `git commit`, run the principles check.
# Blocks the commit (exit 2) on a hit. Anything else passes.
cmd=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(JSON.parse(s).tool_input.command||"")}catch{}})')
case "$cmd" in *"git commit"*) ;; *) exit 0 ;; esac
base=origin/main; git rev-parse --verify -q "$base" >/dev/null || base=main
node "$(dirname "$0")/check-principles.mjs" "$base" >&2 || exit 2
