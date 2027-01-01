const generalOutline = [
  "What would you like to build or improve?",
  "What do you have today, and what needs to change?",
  "Who will use it, and in which country?",
  "When would you like to start, and what constraints should we know about?",
];
const productionQuestions = [
  "How many prototypes do you need? If known, include your estimated production volume and the period it covers.",
  "What is your target date? Let us know whether non-confidential drawings or specifications are available.",
];
export const enquiryTopics = [
  { id: "", outline: generalOutline },
  { id: "fleet-monitoring", name: "Fleet monitoring", outline: [
    "How many vehicles are in the fleet, and where do they operate?",
    "Which trackers or data feeds do you use, if any?",
    "Which trip, location or temperature alert should the pilot cover?",
    "What would a successful trial show? Please leave out driver details and live vehicle locations.",
  ] },
  { id: "connected-equipment", outline: [
    "What equipment do you have, and what would you like to monitor or control?",
    "Which controller and interfaces does it use? Tell us what needs to stay in place.",
    "How many machines and sites are involved, and in which country?",
    "What would you like to test first, and when?",
  ] },
  { id: "hardware-engineering", outline: [
    "Which board, display or enclosure do you want to adapt?",
    "Which dimensions, connections or functions must stay the same?",
    "What needs to change, and where will the hardware be used?",
    ...productionQuestions,
  ] },
  { id: "firmware", outline: [
    "Which device model do you use? Include the firmware version if you know it.",
    "What should change, and which existing functions must stay the same?",
    "How will you check that the change works? Include a target date if you have one.",
    "Let us know whether source code, build tools or a sample device are available. A brief description is enough.",
  ] },
  { id: "vehicle-disinfection", outline: [
    "In which country will the system be used, and how many vehicles are involved?",
    "What equipment is already installed?",
    "Which languages and user roles do you need?",
    "Would you prefer cloud hosting or your own server? It’s fine if you haven’t decided yet.",
    "What would you like to evaluate first, and when?",
  ] },
  { id: "workflow-engineering", outline: [
    "Which product and version do you use? What settings or interfaces can you access?",
    "Who will use it, and which language and terminology do they need?",
    "What should change in the current interface or workflow?",
    "Which devices or systems does it need to work with?",
    "What would make the first version useful, and when do you need it?",
  ] },
  { id: "product-engineering", outline: [
    "Who is the product for, and what problem should it solve?",
    "What is the most important task for the first version?",
    "Do you have a concept, design or existing prototype?",
    "Which platforms, languages or interfaces do you need?",
    "What would you like to test first, and what are your timing and budget constraints?",
  ] },
  { id: "ai-integration", outline: [
    "Which systems or services do you want to connect?",
    "What information should pass between them, and what should happen next?",
    "Which interfaces and non-confidential documentation are available?",
    "Are there hosting, data access or service-provider constraints?",
    "How should we test the first integration, and when do you need it?",
  ] },
  { id: "alarm-review", name: "AI alarm review", outline: [
    "Which alarms or records take the most time to review?",
    "Where do the records come from? Describe the available data without sharing confidential information.",
    "What should the summary show, and who will check it?",
    "Which software should it work with, and are there hosting or data access constraints?",
    "How would your team judge whether the first version is useful?",
  ] },
  { id: "ambulance-ai", outline: [
    "Which mission records would your team like to review?",
    "Which systems or devices would provide the events, and what interfaces are available?",
    "Which languages and user roles do you need?",
    "Where would the system run, and are there data access constraints?",
    "What would you like to evaluate first, and when? Please describe the use case without sending patient information.",
  ] },
  { id: "intelligent-operator", outline: [
    "What type of calls would your team like to review?",
    "Which languages and organisation-specific terminology do you need?",
    "Which call-handling system do you use, and what audio interfaces are available?",
    "What information should the assistant highlight, and who will check it?",
    "How would you evaluate the first version, and when? Please describe the use case without sending real call recordings or personal information.",
  ] },
  { id: "anchor", name: "Anchor", outline: generalOutline },
];
