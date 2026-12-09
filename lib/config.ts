// Edit this file to personalise the invitation.
export const wedding = {
  groom: "Santosh",
  bride: "Meghana",
  groomParents: [
    "Shri. Jayprakash Mudgal",
    "Smt. Jaylaxmi Mudgal",
  ], // one entry per line
  brideParents: ["Sri. Raju Kallappa Padaguri", "Smt. Shobha Raju Padaguri"], // one entry per line
  // ISO local time of the wedding muhurtam
  date: "2026-12-18T12:35:00",
  venue: "Shri Channabasav Swami Kalyan Mantapa",
  address: "Gangavati, Dist. Koppal",
  mapsQuery: "Shri Channabasav Swami Kalyan Mantapa, Gangavati, Koppal",
};

export const events = [
  {
    name: "Ring Ceremony",
    date: "17 December 2026",
    time: "7:30 PM",
    timeLabel: "7:30 PM onwards",
    venue: "Shri Channabasav Swami Kalyan Mantapa, Gangavati, Dist. Koppal",
    note: "",
  },
  {
    name: "Wedding",
    date: "18 December 2026",
    time: "12:35 PM",
    timeLabel: "Muhurtam · 12:35 PM",
    venue: "Shri Channabasav Swami Kalyan Mantapa, Gangavati, Dist. Koppal",
    note: "",
    featured: true,
  },
  {
    name: "Reception (Bride's)",
    date: "20 December 2026",
    time: "10:30 AM",
    timeLabel: "10:30 AM – 11:30 AM",
    venue: "Shri Sindhi Sanskrutika Bhavan, Vinayak Nagar, Hindalga Road, Belagavi",
    note: "Pujya Shri Mahaswamiji's Basava Anubhava Discourse · Lunch from 12:00 noon",
  },
];

// One map card per venue (the query is what Google Maps searches for)
export const venues = [
  {
    event: "Ring Ceremony & Wedding",
    name: "Shri Channabasav Swami Kalyan Mantapa",
    address: "Gangavati, Dist. Koppal",
    query: "Shri Channabasav Swami Kalyan Mantapa, Gangavati, Koppal",
  },
  {
    event: "Reception (Bride's)",
    name: "Shri Sindhi Sanskrutika Bhavan",
    address: "Vinayak Nagar, Hindalga Road, Belagavi",
    query: "Sindhi Sanskrutika Bhavan, Vinayak Nagar, Hindalga Road, Belagavi",
  },
];
export const photos = [
  { src: "/photos/moment-1.jpg", caption: "Side by side", pos: "50% 40%" },
]; // add more real photos (jpg/png/webp) in /public/photos
