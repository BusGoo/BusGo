import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  busgoApi,
  type BookingResponse,
  type TripSummaryResponse,
  type UserResponse,
} from "../api/busgoApi";
import { getStoredToken, setStoredToken } from "../api/client";

interface SearchQuery {
  source: string;
  destination: string;
  date: string;
}

interface BusGoContextValue {
  user: UserResponse | null;
  setAuth: (token: string, user: UserResponse) => void;
  logout: () => void;
  refreshUser: () => Promise<void>;
  searchQuery: SearchQuery;
  setSearchQuery: (q: SearchQuery) => void;
  selectedTrip: TripSummaryResponse | null;
  setSelectedTrip: (trip: TripSummaryResponse | null) => void;
  selectedSeats: string[];
  setSelectedSeats: (seats: string[]) => void;
  lastBooking: BookingResponse | null;
  setLastBooking: (b: BookingResponse | null) => void;
  selectedBookingId: number | null;
  setSelectedBookingId: (id: number | null) => void;
}

const BusGoContext = createContext<BusGoContextValue | null>(null);

function defaultJourneyDate() {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  return d.toISOString().slice(0, 10);
}

export function BusGoProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [searchQuery, setSearchQuery] = useState<SearchQuery>({
    source: "Bengaluru",
    destination: "Chennai",
    date: defaultJourneyDate(),
  });
  const [selectedTrip, setSelectedTrip] = useState<TripSummaryResponse | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [lastBooking, setLastBooking] = useState<BookingResponse | null>(null);
  const [selectedBookingId, setSelectedBookingId] = useState<number | null>(null);

  const setAuth = (token: string, nextUser: UserResponse) => {
    setStoredToken(token);
    setUser(nextUser);
  };

  const logout = () => {
    setStoredToken(null);
    setUser(null);
  };

  const refreshUser = async () => {
    if (!getStoredToken()) return;
    try {
      const me = await busgoApi.me();
      setUser(me);
    } catch {
      logout();
    }
  };

  useEffect(() => {
    void refreshUser();
  }, []);

  return (
    <BusGoContext.Provider
      value={{
        user,
        setAuth,
        logout,
        refreshUser,
        searchQuery,
        setSearchQuery,
        selectedTrip,
        setSelectedTrip,
        selectedSeats,
        setSelectedSeats,
        lastBooking,
        setLastBooking,
        selectedBookingId,
        setSelectedBookingId,
      }}
    >
      {children}
    </BusGoContext.Provider>
  );
}

export function useBusGo() {
  const ctx = useContext(BusGoContext);
  if (!ctx) {
    throw new Error("useBusGo must be used inside BusGoProvider");
  }
  return ctx;
}
