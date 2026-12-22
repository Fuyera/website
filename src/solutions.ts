export const ways = [
  { title: "Use a ready-made solution", body: "Your site is close to one we already know, so we configure the existing system.", price: "Quoted by site and number of devices", link: "See solutions", href: "/solutions" },
  { title: "Have it built", body: "You need your own device, console or AI workflow. We take it from requirements to delivery.", price: "Scope first, then a project quote", link: "See AI & custom development", href: "/services" },
  { title: "Buy the hardware", body: "You have your own developers and need controllers, modules, computers or parts.", price: "Choose and request a quote in the store", link: "Go to the hardware store", href: "store" },
] as const;

export const flagship = {
  id: "vehicle-disinfection",
  href: "/solutions/vehicle-disinfection",
  name: "Ambulance disinfection management",
  short: "The unit in the vehicle runs the disinfection cycle, and the console records every run. Managers can see which vehicle is still due today, which run stopped early and which unit needs fluid.",
  views: [
    ["In the vehicle", "A touchscreen controller and misting unit that run with nobody inside and keep records when offline."],
    ["In the console", "Access by organisation and role, with history, export and alarm handling."],
    ["On a phone", "Status and records, with a required check that the vehicle is empty before a remote start."],
  ],
  status: "The management console is live. The new vehicle unit is in prototype testing. Supply outside China depends on local product registration and certification.",
} as const;

export const otherSolutions = [
  { id: "connected-equipment", name: "Connected equipment", body: "Add a screen, connectivity, a console and a mobile app to equipment you make or maintain. The same approach works for pump stations, cabinets and other field equipment.", status: "Built per project" },
  { id: "emergency-records", name: "Emergency mission and call records", body: "Mission timelines, call details and corrections in one place, with a person confirming the final record.", status: "Engineering prototype, open to pilots" },
] as const;

export const aiWork = [
  ["Alarms and run history", "Too much data for anyone to read", "A daily summary of faults, with checks drafted from the manual"],
  ["Recordings and calls", "No time to listen to them all", "Text, key points and questions that were missed"],
  ["Documents and forms", "Scattered content, typed in again and again", "Answers with the original source, and forms filled in for a person to confirm"],
  ["Equipment that is not connected", "Someone has to go to the site", "A control board, screen, console and mobile app"],
] as const;

export const startSteps = [
  ["Tell us the problem", "A few sentences will do. Drawings, parts lists or screenshots help."],
  ["Agree scope, price and hosting", "The system can run in the cloud or on your own server."],
  ["Try it, then extend it", "Start with one device or one team, and roll it out once it proves useful."],
] as const;
