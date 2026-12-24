export interface IReservation {
  reference: string;
  type: string;
  date: string;
  slot: string;
  party: number;
  table?: number;
  zone?: string;
  name: string;
  phone: string;
  email?: string;
  notes?: string;
  status: string;
}

export interface IAvailability {
  date: string;
  holdMinutes: number;
  zones: string[];
  slots: { slot: string; seatsLeft: number; tablesLeft: number }[];
}
