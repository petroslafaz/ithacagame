// Narrative progress changes only on an interaction or an explicit choice.
// Walking, NPC motion and the lighting switch never spend a story action.
export type Signal = "private" | "public";
export type Chapter = {
  warned: boolean;
  orders: boolean;
  named: boolean;
  signal: Signal | null;
  sent: boolean;
};
export const freshChapter = (): Chapter => ({
  warned: false,
  orders: false,
  named: false,
  signal: null,
  sent: false,
});
export type Line = [speaker: string, text: string];
export type Dialogue = { lines: Line[]; decision?: boolean };
export const goal = (c: Chapter, dog: boolean) => {
  if (c.sent) return { id: -1, title: "Read the outcome" };
  if (c.signal) return { id: 1, title: "Raise the signal" };
  if (c.named && !dog && !c.orders) return { id: 1, title: "Find the orders" };
  if (!c.warned && !c.orders) return { id: 5, title: "Meet Athena" };
  return { id: 0, title: "Speak to Eumaeus" };
};
export function notes(c: Chapter, dog: boolean) {
  if (c.sent)
    return c.signal === "private"
      ? "My son saw the blue cloth. He’s bound for the hidden cove. Eumaeus knows who I am, and the palace still expects a stranger."
      : "Telemachus turned away from the harbour. The man in red saw our warning too. My name is safe, but the suitors know someone helped my son.";
  if (c.signal)
    return (
      "I must tie the " +
      (c.signal === "private" ? "blue cloth" : "white cloth") +
      " to the fishing boat’s mast. Telemachus will see it from the channel."
    );
  if (c.named && c.orders)
    return "I have the suitors’ orders. Eumaeus asked for proof. I should show him the seal.";
  if (c.named)
    return dog
      ? "Argos can vouch for me. I should return to Eumaeus."
      : "Eumaeus doubts me. I could search the skiff or bring the old dog to him.";
  if (c.warned || c.orders)
    return (
      "The suitors are waiting at the harbour. Eumaeus knows how to signal my son. " +
      (dog
        ? "Argos remembers me. Will Eumaeus?"
        : c.orders
          ? "I can show him the suitors’ orders."
          : "The skiff may hold proof. Or I could take Argos with me.")
    );
  return "A woman with an owl waits by the fishing boat. How does she know my name?";
}
export function goddess(c: Chapter): Line[] {
  if (c.sent)
    return [
      [
        "Athena",
        c.signal === "private"
          ? "Even a king needs someone to keep his secrets. Go to the cove."
          : "Your son lives. Now the men in red will be asking about that white cloth.",
      ],
    ];
  if (c.signal)
    return [
      ["Athena", "The wind is rising. Tie the cloth to the skiff’s mast."],
    ];
  if (c.warned)
    return [
      [
        "Athena",
        "Search the boat for proof, or take your hound up the steps. Eumaeus will listen.",
      ],
    ];
  c.warned = true;
  return [
    ["Athena", "Twenty years away, Odysseus. Do you know your own shore?"],
    ["Odysseus", "I know those steps. Where is my son?"],
    [
      "Athena",
      "Still at sea. Penelope’s suitors are waiting for him at the harbour.",
    ],
    [
      "Athena",
      c.orders
        ? "Take their orders to Eumaeus. He knows how to warn Telemachus."
        : "Eumaeus knows a signal. Search the skiff for proof, or bring him a friend who knows your face.",
    ],
  ];
}
export function skiffLines(c: Chapter): Line[] {
  if (c.sent)
    return [
      [
        "Odysseus",
        c.signal === "private"
          ? "He saw the blue. He’s safe for now."
          : "The man in red saw the signal. Word will reach the palace.",
      ],
    ];
  if (c.signal) {
    c.sent = true;
    return [
      [
        "Odysseus",
        c.signal === "private"
          ? "Blue for the cove. Turn, my son. Follow the tide."
          : "White for danger. Please, my son, look this way.",
      ],
      [
        "Odysseus",
        c.signal === "private"
          ? "He’s changed course. Only Eumaeus and I know where he’ll land."
          : "He’s turning away! But that man in red has seen the cloth.",
      ],
    ];
  }
  if (c.orders)
    return [["Odysseus", "I have the orders. I’ll take them up to the farm."]];
  c.orders = true;
  return [
    ["Odysseus", "A wax tablet under the bench. Antinous’s seal."],
    [
      "The suitors’ orders",
      "“Watch the harbour. Seize Telemachus the moment he lands.”",
    ],
    [
      "Odysseus",
      "Eumaeus must see this. He used to signal our boats from the farm.",
    ],
  ];
}
export function decide(c: Chapter, reveal: boolean, dog: boolean): Dialogue {
  c.named = reveal;
  if (!reveal) {
    c.signal = "public";
    return {
      lines: [
        ["Odysseus", "A stranger who owes the prince a kindness. That’s all."],
        [
          "Eumaeus",
          "Then take this white cloth. Fly it from the skiff. Every sailor knows it means danger. So do the suitors.",
        ],
      ],
    };
  }
  if (!dog && !c.orders)
    return {
      lines: [
        ["Odysseus", "I am Odysseus. I’ve come home."],
        [
          "Eumaeus",
          "Three men have told me that this year. Bring me proof of the plot, or let me see if Argos knows you.",
        ],
      ],
    };
  c.signal = "private";
  return {
    lines: [
      [
        "Odysseus",
        dog
          ? "You taught Argos that whistle with me. It’s me, old friend."
          : "I’m Odysseus. Here, read what Antinous has ordered.",
      ],
      [
        "Eumaeus",
        dog
          ? "He hasn’t answered that call since you sailed. My king…"
          : "That seal is real. Show me your hands… I’d know those scars anywhere.",
      ],
      [
        "Eumaeus",
        "Take my blue cloth. Fly it from the skiff. The boy and I chose that sign for the hidden cove.",
      ],
    ],
  };
}
export function swineherd(c: Chapter, dog: boolean, greet: Line[]): Dialogue {
  if (c.sent)
    return {
      lines: [
        [
          "Eumaeus",
          c.signal === "private"
            ? "I’ll be waiting at the cove with a dry cloak for him."
            : "The palace has sent a man down the road. Take care.",
        ],
      ],
    };
  if (c.signal)
    return {
      lines: [
        ["Eumaeus", "Quickly, the cloth goes on the fishing boat’s mast."],
      ],
    };
  if (c.named) return decide(c, true, dog);
  if (!c.orders && !c.warned) return { lines: greet };
  return {
    lines: [
      ...greet,
      ["Odysseus", "The suitors are waiting for Telemachus. Help me warn him."],
      ["Eumaeus", "I can give you a signal. First, tell me who you are."],
    ],
    decision: true,
  };
}
