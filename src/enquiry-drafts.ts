// Buyer-written enquiry templates. Greetings and sign-offs are added by the contact page.
// Unknown topics, including the legacy Anchor enquiry, use the general template.
export const enquiryDrafts: Record<string, string[]> = {
  "fleet-monitoring": [
    "We’d like to monitor [number and type of vehicles] in [region]. We need to [describe one tracking or alert requirement].",
    "Could you tell us what you need to assess our tracking data and quote for a pilot?"
  ],
  "": [
    "We’d like to [build or improve something]. We currently use [equipment or software].",
    "Could you advise on a suitable first step and what you need for an initial quote?"
  ],
  "connected-equipment": [
    "We use [equipment] and would like to [monitor or control something].",
    "Can we reuse our existing controller? Please let us know what you need to assess the project and prepare an initial quote."
  ],
  "firmware": [
    "We need firmware for [device or board model] to [describe the function]. We’d like to keep the existing hardware.",
    "Current firmware version: [if known].\r\nAcceptance test: [expected result, if agreed].",
    "Could you let us know what you need to assess feasibility and provide an initial quote?"
  ],
  "hardware-engineering": [
    "We’d like to adapt [board, display or enclosure] for use in [country and conditions].",
    "We need to change [features] while keeping [dimensions, interfaces or functions].",
    "We need [quantity] prototypes by [date]. We expect to produce [quantity] units per [month or year].",
    "Could you review feasibility and tell us what you need for an initial quote?"
  ],
  "vehicle-disinfection": [
    "We’d like to evaluate disinfection management for [number] vehicles in [country].",
    "The vehicles have [equipment]. We need [languages] for [user roles].",
    "For hosting, we’re considering [cloud hosting or our own server]. We hope to test [functions] by [date].",
    "Could you advise on suitability, availability and the next steps for an evaluation?"
  ],
  "workflow-engineering": [
    "We use [product and version] and would like to adapt it for [users and language].",
    "We need [interface or workflow changes], including [terminology]. It must work with [devices or systems].",
    "We have access to [settings, interfaces or source files]. We hope to test [task] by [date].",
    "Could you assess what can be changed and suggest a first version?"
  ],
  "product-engineering": [
    "We’re developing [product] to help [users] with [problem]. Our first priority is [task].",
    "We currently have [concept, designs or prototype] and need [platforms, languages and interfaces].",
    "We’d like to test [outcome] by [date], with a budget of [range, if known].",
    "What would you recommend for the first prototype, and could you provide an initial quote?"
  ],
  "ai-integration": [
    "We’d like to connect [systems or services] so that [data] triggers [action].",
    "Available interfaces and non-confidential documentation include [summary].",
    "We need to allow for [hosting, data access or provider restrictions]. We’d like to test [workflow] by [date].",
    "Could you check compatibility and estimate the work and cost involved?"
  ],
  "alarm-review": [
    "Our team reviews [alarm or record types] from [systems]. We’d like to reduce the time this takes.",
    "We’d like [role] to check a summary of [information]. We can provide [non-confidential data description].",
    "It should work with [software]. Hosting and access constraints are [details]. We would assess it by [criteria].",
    "How would you test this with our team, and what would the evaluation cost?"
  ],
  "ambulance-ai": [
    "We’d like to evaluate the prototype for [mission record types and review tasks, without patient information].",
    "Events would come from [systems and interfaces]. We need [languages] for [user roles].",
    "It would run on [hosting arrangement], with [access constraints]. We’d like to test [task] by [date].",
    "Could you advise on feasibility and the next steps for a prototype evaluation?"
  ],
  "intelligent-operator": [
    "We’d like to evaluate the prototype for [call types and tasks, without recordings or personal information].",
    "We use [call system and audio interfaces] and need [languages and terminology].",
    "It should highlight [information] for [role] to check. We’d like to assess [criteria] by [date].",
    "Could you advise on feasibility and the next steps for a prototype evaluation?"
  ]
};
