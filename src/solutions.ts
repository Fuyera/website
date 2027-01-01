export const ways = [
  { title: "Explore fleet monitoring", body: "Follow 36 simulated vehicles in Singapore, replay trips and check cargo temperature alerts. The demo and source code are public.", link: "Try the fleet monitoring demo", href: "/solutions/fleet-monitoring" },
  { title: "Keep your existing hardware", body: "Need a controller to record readings during a network outage? See how to specify a firmware change and test the result.", link: "Explore firmware development", href: "/services/firmware-development" },
  { title: "Browse hardware", body: "Browse modules, boards and industrial computers. The hardware store is in preview and is not taking orders yet.", link: "Preview the catalogue", href: "store" },
] as const;

export const flagship = {
  id: "vehicle-disinfection",
  href: "/solutions/vehicle-disinfection",
  name: "Ambulance disinfection management",
  short: "See which vehicles are due for disinfection today, which cycles stopped early and which units need a refill.",
  views: [
    ["In the vehicle", "The touchscreen controller and misting unit are intended for use in an empty vehicle. The design includes local storage for cycle records during a network outage."],
    ["In the console", "Managers can review and export cycle records and track alarms. Access depends on the user’s organisation and role."],
    ["On a phone", "Check device status and cycle records. Remote start requires someone to confirm that the vehicle is empty."],
  ],
  status: "The management console is in use and currently supports Chinese only. We assess English localisation separately. The new vehicle unit is undergoing prototype testing. Supply outside China depends on local registration and certification requirements.",
} as const;

export const otherSolutions = [
  { id: "connected-equipment", name: "Connected equipment", body: "Add a screen, connectivity, a console and a mobile app to equipment you make or maintain. The same approach works for pump stations, cabinets and other field equipment.", status: "Custom development" },
  { id: "emergency-records", name: "Emergency mission and call records", body: "Explore two engineering prototypes. One helps teams review ambulance mission records. The other helps call handlers check information from a transcript.", status: "Engineering prototypes for evaluation" },
] as const;

export const aiWork = [
  ["Alarms and run history", "Too much data for anyone to read", "An alarm summary linked to the original records, with checks for a technician to review"],
  ["Recordings and calls", "No time to listen to them all", "Transcripts, key points and missing details for a person to check"],
  ["Documents and forms", "Scattered content, typed in again and again", "Answers linked to their sources and draft forms for review"],
  ["Equipment that is not connected", "Someone has to go to the site", "A control board, screen, console and mobile app"],
] as const;

export const startSteps = [
  ["Tell us the problem", "Describe the device, the users and the result you need. Leave confidential details out of your first message."],
  ["Confirm scope and cost", "Before development starts, we agree on what we’ll deliver, how we’ll test it and what it will cost."],
  ["Try it, then extend it", "Start with one device or one team, and roll it out once it proves useful."],
] as const;
