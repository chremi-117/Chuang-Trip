export interface ItineraryStop {
  id: string;
  name: string;
  enName: string; // English name for landmarks
  time: string;
  type: 'spot' | 'food' | 'transport' | 'stay';
  note?: string[];
  link?: string; // Map link
  duration?: string;
  transportMethod?: string; // e.g., "Tube 30min"
}

export interface DailyItinerary {
  date: string; // MM/DD
  fullDate: string; // YYYY-MM-DD for sorting logic if needed
  city: string;
  title?: string;
  stops: ItineraryStop[];
}

export interface Traveler {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  item: string;
  amountGBP: number;
  timestamp: number;
  image?: string; // Base64 string
  payerId: string; // ID of the Traveler who paid
  splitWith: string[]; // Array of Traveler IDs who share this bill
}

export interface TodoItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface NoteItem {
  id: string;
  text: string;
}

export interface ExchangeSettings {
  rate: number;
}
