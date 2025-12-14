import { DailyItinerary, TodoItem } from './types';

export const ITINERARY_DATA: DailyItinerary[] = [
  {
    date: "12/23",
    fullDate: "2024-12-23",
    city: "London",
    stops: [
      {
        id: "d1-1",
        time: "11:30",
        name: "Airbnb Check-in",
        enName: "Accommodation",
        type: "stay",
        note: ["Depart by 11:30"],
        link: "https://maps.apple.com/?q=London",
        transportMethod: "30min"
      },
      {
        id: "d1-2",
        time: "12:00",
        name: "Westminster Abbey",
        enName: "Westminster Abbey",
        type: "spot",
        note: ["Arrive by 12:00", "Buy tickets on site"],
        link: "https://maps.apple.com/?q=Westminster+Abbey",
        transportMethod: "Bus24 30min"
      },
      {
        id: "d1-3",
        time: "14:00",
        name: "The British Museum",
        enName: "The British Museum",
        type: "spot",
        note: ["Entry at 14:00"],
        link: "https://maps.apple.com/?q=The+British+Museum",
        transportMethod: "Bus8/Tube 20min"
      },
      {
        id: "d1-4",
        time: "Afternoon",
        name: "St. Paul's Cathedral",
        enName: "St. Paul's Cathedral",
        type: "spot",
        link: "https://maps.apple.com/?q=St+Paul's+Cathedral",
        transportMethod: "Tube 10min"
      },
      {
        id: "d1-5",
        time: "Afternoon",
        name: "Borough Market",
        enName: "Borough Market",
        type: "food",
        link: "https://maps.apple.com/?q=Borough+Market",
        transportMethod: "Walk 2min"
      },
      {
        id: "d1-6",
        time: "Afternoon",
        name: "London Bridge",
        enName: "London Bridge",
        type: "spot",
        link: "https://maps.apple.com/?q=London+Bridge",
        transportMethod: "Walk 15min"
      },
      {
        id: "d1-7",
        time: "Afternoon",
        name: "Tower Bridge",
        enName: "Tower Bridge",
        type: "spot",
        note: ["Ticket £12/per"],
        link: "https://maps.apple.com/?q=Tower+Bridge",
        transportMethod: "Walk 5min"
      },
      {
        id: "d1-8",
        time: "Afternoon",
        name: "Tower of London",
        enName: "Tower of London",
        type: "spot",
        link: "https://maps.apple.com/?q=Tower+of+London",
        transportMethod: "Walk 14min"
      },
      {
        id: "d1-9",
        time: "Evening",
        name: "Whitechapel Gallery",
        enName: "Whitechapel Gallery",
        type: "spot",
        link: "https://maps.apple.com/?q=Whitechapel",
        transportMethod: "Tube/Bus 20-25min"
      },
      {
        id: "d1-10",
        time: "Evening",
        name: "Millennium Bridge",
        enName: "Millennium Bridge",
        type: "spot",
        link: "https://maps.apple.com/?q=Millennium+Bridge",
        transportMethod: "Bus 13min / Walk 16min"
      },
      {
        id: "d1-11",
        time: "Dinner",
        name: "Flat Iron Steak",
        enName: "Flat Iron Steak",
        type: "food",
        link: "https://maps.apple.com/?q=Flat+Iron"
      }
    ]
  },
  {
    date: "12/24",
    fullDate: "2024-12-24",
    city: "London",
    stops: [
      {
        id: "d2-1",
        time: "Morning",
        name: "Buckingham Palace",
        enName: "Buckingham Palace",
        type: "spot",
        link: "https://maps.apple.com/?q=Buckingham+Palace",
        transportMethod: "Tube 30min"
      },
      {
        id: "d2-2",
        time: "Morning",
        name: "Big Ben",
        enName: "Big Ben",
        type: "spot",
        link: "https://maps.apple.com/?q=Big+Ben",
        transportMethod: "Walk 18min"
      },
      {
        id: "d2-3",
        time: "Noon",
        name: "London Eye",
        enName: "London Eye",
        type: "spot",
        link: "https://maps.apple.com/?q=London+Eye",
        transportMethod: "Walk 10min"
      },
      {
        id: "d2-4",
        time: "Afternoon",
        name: "Trafalgar Square",
        enName: "Trafalgar Square",
        type: "spot",
        link: "https://maps.apple.com/?q=Trafalgar+Square",
        transportMethod: "Walk 16min"
      },
      {
        id: "d2-5",
        time: "Afternoon",
        name: "Leicester Square",
        enName: "Leicester Square",
        type: "spot",
        link: "https://maps.apple.com/?q=Leicester+Square",
        transportMethod: "Walk 5min"
      },
      {
        id: "d2-6",
        time: "Afternoon",
        name: "Chinatown",
        enName: "Chinatown",
        type: "food",
        link: "https://maps.apple.com/?q=Chinatown+London",
        transportMethod: "Walk 5min"
      },
      {
        id: "d2-7",
        time: "Afternoon",
        name: "Soho",
        enName: "Soho",
        type: "spot",
        link: "https://maps.apple.com/?q=Soho+London",
        transportMethod: "Walk 8min"
      },
      {
        id: "d2-8",
        time: "Evening",
        name: "Regent Street",
        enName: "Regent Street",
        type: "spot",
        link: "https://maps.apple.com/?q=Regent+Street",
        transportMethod: "Walk 6min"
      },
      {
        id: "d2-9",
        time: "Evening",
        name: "Oxford Street",
        enName: "Oxford Street",
        type: "spot",
        link: "https://maps.apple.com/?q=Oxford+Street",
        transportMethod: "Walk 5min"
      },
      {
        id: "d2-10",
        time: "Night",
        name: "Covent Garden",
        enName: "Covent Garden",
        type: "spot",
        link: "https://maps.apple.com/?q=Covent+Garden",
        transportMethod: "Walk 15min"
      }
    ]
  },
  {
    date: "12/25",
    fullDate: "2024-12-25",
    city: "London",
    stops: [
      {
        id: "d3-1",
        time: "16:00",
        name: "Bus Departure",
        enName: "Bus Departure",
        type: "transport",
        note: ["Moving to Leeds"],
        link: "https://maps.apple.com/?q=London"
      },
      {
        id: "d3-2",
        time: "21:10",
        name: "Leeds Coach Station",
        enName: "Leeds Coach Station",
        type: "transport",
        link: "https://maps.apple.com/?q=Leeds+Coach+Station"
      }
    ]
  },
  {
    date: "12/26",
    fullDate: "2024-12-26",
    city: "Leeds",
    stops: [
      {
        id: "d4-1",
        time: "All Day",
        name: "Leeds City",
        enName: "Leeds",
        type: "spot",
        note: ["Boxing Day / Free Time"]
      }
    ]
  },
  {
    date: "12/27",
    fullDate: "2024-12-27",
    city: "York",
    stops: [
      {
        id: "d5-1",
        time: "10:06",
        name: "Train Departure",
        enName: "Train Departure",
        type: "transport",
        note: ["Arrive York at 11:23"]
      },
      {
        id: "d5-2",
        time: "11:30",
        name: "York City Centre",
        enName: "York City Centre",
        type: "spot",
        transportMethod: "Walk 9min"
      },
      {
        id: "d5-3",
        time: "Afternoon",
        name: "The Shambles",
        enName: "The Shambles",
        type: "spot",
        note: ["Harry Potter Diagon Alley Inspiration"],
        link: "https://maps.apple.com/?q=The+Shambles+York"
      },
      {
        id: "d5-8",
        time: "Late PM",
        name: "The York Dungeon",
        enName: "The York Dungeon",
        type: "spot",
        note: ["Tickets purchased"],
        link: "https://maps.apple.com/?q=The+York+Dungeon",
        transportMethod: "Walk 1min"
      }
    ]
  },
  {
    date: "12/28",
    fullDate: "2024-12-28",
    city: "Sheffield",
    stops: [
      {
        id: "d6-1",
        time: "09:10",
        name: "Train to Sheffield",
        enName: "Train to Sheffield",
        type: "transport",
        note: ["Arrive Sheffield Station at 10:05"],
        link: "https://maps.apple.com/?q=Sheffield+Station"
      },
      {
        id: "d6-2",
        time: "11:00",
        name: "Chatsworth House",
        enName: "Chatsworth House",
        type: "spot",
        note: ["Ticket £36.60", "Pride and Prejudice Filming Location"],
        link: "https://maps.apple.com/?q=Chatsworth+House",
        transportMethod: "Bus 50min"
      },
      {
        id: "d6-9",
        time: "Evening",
        name: "Return Home",
        enName: "Return",
        type: "transport",
        link: "https://maps.apple.com/?q=Sheffield+Station"
      }
    ]
  },
  {
    date: "12/29",
    fullDate: "2024-12-29",
    city: "Edinburgh",
    stops: [
      {
        id: "d7-1",
        time: "07:10",
        name: "Train to Edinburgh",
        enName: "Train to Edinburgh",
        type: "transport",
        note: ["Arrive Doncaster 08:12 (Transfer)", "Depart 08:43", "Arrive Edinburgh 11:33"]
      },
      {
        id: "d7-3",
        time: "12:30",
        name: "Alpine Coaster",
        enName: "Midlothian Snowsports Centre",
        type: "spot",
        note: ["Alpine Coaster"],
        link: "https://maps.apple.com/?q=Midlothian+Snowsports+Centre",
        transportMethod: "Bus 1hr / Uber 20min"
      },
      {
        id: "d7-4",
        time: "14:30",
        name: "Greyfriars Kirkyard",
        enName: "Greyfriars Kirkyard",
        type: "spot",
        link: "https://maps.apple.com/?q=Greyfriars+Kirkyard",
        transportMethod: "Bus 1hr / Uber 20min"
      },
      {
        id: "d7-7",
        time: "Afternoon",
        name: "Edinburgh Castle",
        enName: "Edinburgh Castle",
        type: "spot",
        note: ["No Guide £20", "Guided £36"],
        link: "https://maps.apple.com/?q=Edinburgh+Castle"
      }
    ]
  },
  {
    date: "12/30",
    fullDate: "2024-12-30",
    city: "Leeds",
    stops: [
      {
        id: "d8-1",
        time: "All Day",
        name: "Leeds Rest",
        enName: "Leeds",
        type: "stay"
      }
    ]
  },
  {
    date: "12/31",
    fullDate: "2024-12-31",
    city: "Paris",
    stops: [
      {
        id: "d9-1",
        time: "14:45",
        name: "Departure",
        enName: "Departure to Airport",
        type: "transport",
        transportMethod: "1hr 23min"
      },
      {
        id: "d9-2",
        time: "18:55",
        name: "Flight Departure",
        enName: "Flight Departure",
        type: "transport",
        note: ["Arrive Paris Orly/CDG 21:25"]
      },
      {
        id: "d9-3",
        time: "22:00",
        name: "Airbnb Check-in",
        enName: "Airbnb",
        type: "stay",
        transportMethod: "Taxi 40min"
      },
      {
        id: "d9-5",
        time: "23:50",
        name: "Arc de Triomphe",
        enName: "Arc de Triomphe",
        type: "spot",
        note: ["New Year Countdown"],
        link: "https://maps.apple.com/?q=Arc+de+Triomphe"
      }
    ]
  },
  {
    date: "01/01",
    fullDate: "2025-01-01",
    city: "Paris",
    stops: [
      {
        id: "d10-1",
        time: "Morning",
        name: "Rest",
        enName: "New Year Rest",
        type: "stay",
        note: ["Late Start"]
      },
      {
        id: "d10-2",
        time: "Afternoon",
        name: "Eiffel Tower",
        enName: "La Tour Eiffel",
        type: "spot",
        link: "https://maps.apple.com/?q=Eiffel+Tower"
      },
      {
        id: "d10-3",
        time: "Evening",
        name: "Seine Cruise",
        enName: "Seine River Cruise",
        type: "spot",
        link: "https://maps.apple.com/?q=Seine+River"
      }
    ]
  },
  {
    date: "01/02",
    fullDate: "2025-01-02",
    city: "Paris",
    stops: [
       {
        id: "d11-1",
        time: "Morning",
        name: "Louvre Museum",
        enName: "Musée du Louvre",
        type: "spot",
        link: "https://maps.apple.com/?q=Louvre+Museum"
      },
      {
        id: "d11-2",
        time: "Afternoon",
        name: "Montmartre",
        enName: "Montmartre & Sacré-Cœur",
        type: "spot",
        link: "https://maps.apple.com/?q=Montmartre"
      }
    ]
  }
];

export const INITIAL_PRE_DEPARTURE_LIST: TodoItem[] = [
  { id: "1", text: "Passport", checked: false },
  { id: "2", text: "BRP / Visa", checked: false },
  { id: "3", text: "SIM Card", checked: false },
  { id: "4", text: "Power Adapter", checked: false },
  { id: "5", text: "Cash (GBP/EUR)", checked: false },
  { id: "6", text: "Toothbrush / Paste", checked: false },
  { id: "7", text: "Power Bank", checked: false },
  { id: "8", text: "Warm Clothes", checked: false },
  { id: "9", text: "Umbrella / Raincoat", checked: false }
];

export const GUIDE_CONTENT = {
  westminster: {
    title: "Westminster Abbey",
    desc: "A royal church offering daily services for all and a World Heritage Site with over a thousand years of history. It is the final resting place of 30 kings and queens.",
    tips: "Photography is not allowed inside. Audio guides are highly recommended."
  },
  britishMuseum: {
    title: "The British Museum",
    desc: "A public museum dedicated to human history, art and culture. Its permanent collection of some eight million works is among the largest and most comprehensive in existence.",
    tips: "The Rosetta Stone and Egyptian mummies are must-sees. Wear comfortable shoes!"
  },
  chatsworth: {
    title: "Chatsworth House",
    desc: "A stately home in the Derbyshire Dales. Known as the inspiration for Pemberley in Pride and Prejudice, it houses major collections of paintings, furniture, and neoclassical sculpture.",
    tips: "Don't miss the painted hall and the sculpture gallery. The garden is spectacular in winter."
  }
};
