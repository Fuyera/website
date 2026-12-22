export const engineeringCases = [
  {
    id: "ambulance",
    name: "Ambulance systems",
    product: "Ambulance AI System",
    href: "/products/ambulance-ai",
    category: "EDGE SYSTEMS & EVENT INTELLIGENCE",
    title: "Turn separate events into a mission you can review.",
    summary:
      "A local event store connects a mission, its timeline and the evidence behind each recorded step.",
    inputs: ["Mission events", "Source evidence", "Operator corrections"],
    core: "Mission timeline",
    outputs: [
      "Traceable event history",
      "Replay & review",
      "Read-only fleet view",
    ],
    foundation: "Working software foundation",
    audience: "For ambulance operators and integration teams.",
    purpose: "Mission records & review",
    description: "Teams can check each event against its source and see what changed. AI-assisted review is planned for a future version.",
    action: "Discuss an evaluation",
    scenario: ["Review a departure time that was entered incorrectly.", "Select the original event, then open the correction to compare its time and source.", "See the corrected time alongside the original record."],
    evidence: "This software prototype has been tested with synthetic events only. Integration with vehicles and medical devices still requires validation.",
    capabilities: [
      [
        "Event-led architecture",
        "Record events first, then build a consistent mission timeline from them.",
      ],
      [
        "Evidence and corrections",
        "Retain the original event while recording review and correction history.",
      ],
      [
        "Edge and fleet views",
        "The local operator interface shares data with a separate, read-only fleet dashboard through a defined software interface.",
      ],
    ],
    limit:
      "AI-assisted review is planned. The current prototype has no AI features or clinical integrations.",
  },
  {
    id: "operator",
    name: "Intelligent operator",
    product: "Intelligent Operator Assistant",
    href: "/products/intelligent-operator",
    category: "REAL-TIME SPEECH & STRUCTURED INFORMATION",
    title: "Keep call details clear for the operator to review.",
    summary:
      "The prototype brings speech recognition results and key call details into a workspace where operators can check and complete the record.",
    inputs: ["Call audio", "Recognition streams", "Reviewed rules"],
    core: "Operator context",
    outputs: [
      "Readable transcript",
      "Facts & missing fields",
      "Operator review",
    ],
    foundation: "Engineering prototype",
    audience: "For emergency call centres and integration teams.",
    purpose: "Call transcription & operator review",
    description: "The assistant highlights key details and gaps in a call transcript. The operator checks the details with the caller and confirms the record.",
    action: "Discuss integration",
    scenario: ["A caller gives an address but does not specify the entrance.", "Read the transcript, check the extracted fields and ask about the missing detail.", "Keep operator-confirmed information distinct from the original transcript."],
    evidence: "This prototype supports transcription and review. English speech recognition and the connection to your call-handling system still need to be tested in your environment.",
    capabilities: [
      [
        "Streaming speech",
        "Combine speech recognition updates into a readable transcript as the conversation develops.",
      ],
      [
        "Structured assistance",
        "Extract key facts, flag missing information and surface rule-based prompts.",
      ],
      [
        "Failure isolation",
        "Keep speech recognition services separate and show when one is unavailable or providing limited results.",
      ],
    ],
    limit:
      "The operator makes the decisions. An evaluation should cover your terminology, languages and call audio quality.",
  },
  {
    id: "canvas",
    name: "Native desktop",
    product: "laofu canvas",
    href: "/products/laofu-canvas",
    category: "NATIVE INTERACTION & LOCAL PERSISTENCE",
    title: "Add an interaction layer to the content already on screen.",
    summary:
      "A transparent macOS overlay combines drawing tools, pointer pass-through and locally saved strokes.",
    inputs: [
      "Mouse or stylus",
      "Drawing gestures",
      "Keyboard shortcuts",
    ],
    core: "Native ink runtime",
    outputs: ["On-screen annotations", "Hide & resume", "Local recovery"],
    foundation: "Native macOS application",
    audience: "For teachers, presenters and anyone explaining on screen.",
    purpose: "Screen annotation on Mac",
    description: "Draw over slides, documents and videos on your Mac, then switch back to the app underneath.",
    action: "Explore Canvas",
    scenario: ["Explain a point while keeping a document or video in view.", "Draw on a separate layer, then hide the ink to return to the app.", "Bring the marks back when you want to continue explaining."],
    evidence: "A native macOS app for drawing over other apps and restoring locally saved annotations. Available on the Mac App Store. The scene image is an illustration.",
    capabilities: [
      [
        "System-level interaction",
        "Switch between writing on screen and using the application underneath.",
      ],
      [
        "Native rendering",
        "A Swift and AppKit overlay uses Metal for drawing, with persistence kept off the rendering path.",
      ],
      [
        "Local continuity",
        "Store stroke events locally and restore the canvas when the app is reopened.",
      ],
    ],
    limit:
      "Available on the Mac App Store. The version shown here supports one display and screen annotation. It does not include AI or OCR. Check the store for current requirements and features.",
  },
] as const;
export type EngineeringCase = (typeof engineeringCases)[number];
