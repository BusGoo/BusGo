export type Role = "traveller" | "operator" | "admin";
export type Page = string;

export const busResults = [
  {
    operator: "BlueLine Express",
    number: "BG 201",
    type: "AC Sleeper",
    depart: "07:30",
    arrive: "13:15",
    duration: "5h 45m",
    seats: 18,
    fare: 980,
  },
  {
    operator: "CityLink Travels",
    number: "CL 118",
    type: "AC Seater",
    depart: "09:15",
    arrive: "14:30",
    duration: "5h 15m",
    seats: 11,
    fare: 760,
  },
  {
    operator: "Greenway Coaches",
    number: "GW 042",
    type: "Volvo Multi-Axle",
    depart: "22:00",
    arrive: "03:45",
    duration: "5h 45m",
    seats: 7,
    fare: 1150,
  },
];

export const bookings = [
  {
    id: "BG-826401",
    route: "Bengaluru → Chennai",
    operator: "BlueLine Express",
    date: "28 Jun 2025",
    seats: "A3, A4",
    fare: "₹1,960",
    status: "Confirmed",
  },
  {
    id: "BG-794203",
    route: "Hyderabad → Bengaluru",
    operator: "CityLink Travels",
    date: "12 May 2025",
    seats: "B7",
    fare: "₹820",
    status: "Completed",
  },
  {
    id: "BG-761150",
    route: "Pune → Mumbai",
    operator: "WestRide",
    date: "04 Apr 2025",
    seats: "C2",
    fare: "₹550",
    status: "Cancelled",
  },
];

export const operatorNav = [
  ["dashboard", "Dashboard"],
  ["profile", "My Profile"],
  ["buses", "Manage Buses"],
  ["layout", "Seat Layout"],
  ["routes", "Manage Routes"],
  ["schedules", "Schedules & Fares"],
  ["trip", "Seat Availability"],
  ["bookings", "Bookings"],
  ["passengers", "Passenger Lists"],
  ["trips", "Cancel / Reschedule"],
  ["issues", "Issues & Complaints"],
  ["reports", "Reports"],
] as const;

export const adminNav = [
  ["dashboard", "Dashboard"],
  ["travellers", "Manage Travellers"],
  ["operators", "Manage Operators"],
  ["buses", "Registered Buses"],
  ["routes", "Routes & Schedules"],
  ["bookings", "Booking Monitor"],
  ["issues", "Booking Issues"],
  ["complaints", "Complaints"],
  ["reports", "System Reports"],
] as const;
