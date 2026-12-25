// All site content lives here, so wording and prices change in one place.

export const site = {
  name: "Fanzcit Software Solutions",
  short: "Fanzcit",
  url: "https://www.fanzcit.com",
  whatsappNumber: "918086130694",
  whatsappDisplay: "+91 80861 30694",
  // Add your address (for example "hello@fanzcit.com") to switch on the
  // "Email it" button in the quote form. Left empty, the button is hidden.
  email: "",
};

export const services = [
  {
    name: "Websites",
    price: "from ₹3,000",
    text: "Fast company sites and online stores that your team can update without a developer.",
  },
  {
    name: "Mobile apps",
    price: "from ₹15,000",
    text: "Android and iPhone apps from one codebase, taken all the way to the app stores.",
  },
  {
    name: "Business software",
    price: "from ₹15,000",
    text: "Billing, stock, bookings and accounts in one system, shaped to the way you work.",
  },
  {
    name: "Online marketplaces",
    price: "",
    text: "Buyers, sellers, listings and payouts, with an admin panel to run it all.",
  },
  {
    name: "Cloud and support",
    price: "",
    text: "Hosting, backups, monitoring and fixes after launch, so the system stays up.",
  },
];

// The four beats of the scroll film (phone → market → shop → stock room → whole town).
// `at` is where each caption sits in the scroll, 0 to 1; `frame` is the still used
// when motion is off.
export const story = [
  { at: 0.2, frame: 40, tag: "Websites", name: "Your market, in every pocket", line: "Customers find your shop on their phone, wherever they are." },
  { at: 0.43, frame: 80, tag: "Mobile apps", name: "A shop that never closes", line: "Orders, calls and bookings come in day and night, on one screen." },
  { at: 0.65, frame: 120, tag: "Business software", name: "Stock that counts itself", line: "Every box, bill and delivery is tracked as it moves." },
  { at: 0.86, frame: 160, tag: "Cloud and support", name: "Everything, connected", line: "One system runs the whole business, from counter to courier." },
];

// How a project runs (also the plain version shown when the animation is off).
export const stages = [
  { name: "Discover", line: "We learn how you work today, then agree on scope, price and dates in writing." },
  { name: "Design", line: "You see and click through the screens before any code is written." },
  { name: "Build", line: "We build in small parts and show you a working version as each one is ready." },
  { name: "Launch", line: "We put it live, train your team and stay on to fix, update and improve it." },
];

export const promises = [
  { name: "A fixed price in writing", text: "You know the full cost before work starts." },
  { name: "The code is yours", text: "You own the source code and the designs once the project is paid for." },
  { name: "Working demos as we build", text: "You see each part on a real link as soon as it is ready." },
  { name: "Support after launch", text: "We fix problems and make updates after your site or app goes live." },
];

export const questions = [
  {
    q: "How much will my project cost?",
    a: "Websites start at ₹3,000 and apps at ₹15,000. Tell us what you need and you get a fixed quote in writing before any work starts.",
  },
  {
    q: "How long does it take?",
    a: "It depends on the size of the project. Your written quote includes the delivery dates, so you know before work starts.",
  },
  { q: "Who owns the code and the design?", a: "You do, once the project is paid for." },
  {
    q: "What happens after launch?",
    a: "We put it live, train your team and stay on to fix, update and improve it.",
  },
];

export const needs = ["Website", "Mobile app", "Business software", "Online marketplace", "Something else"];

export type Quote = { name: string; phone: string; need: string; about: string };

export function quoteMessage(q: Quote) {
  return [
    "Hello Fanzcit, I'd like a free quote.",
    "",
    `Name: ${q.name.trim()}`,
    `Phone: ${q.phone.trim()}`,
    `I need: ${q.need}`,
    "",
    "About the project:",
    q.about.trim(),
  ].join("\n");
}

export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const helloUrl = whatsappUrl("Hello Fanzcit, I'd like a free quote.");
