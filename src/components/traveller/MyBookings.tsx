import { useEffect, useState } from "react";
import { Ticket } from "lucide-react";
import { busgoApi, type BookingResponse } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import type { Page } from "../../data";
import { Badge, Button } from "../shared";

type Navigate = (page: Page) => void;

export function MyBookings({ navigate }: { navigate: Navigate }) {
  const { user, setSelectedBookingId } = useBusGo();
  const [tab, setTab] = useState("All");
  const [bookings, setBookings] = useState<BookingResponse[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    busgoApi
      .myBookings()
      .then(setBookings)
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, [user]);

  const filtered = bookings.filter((b) => {
    if (tab === "All") return true;
    if (tab === "Upcoming") return b.status === "CONFIRMED" || b.status === "PENDING";
    return b.status === tab.toUpperCase();
  });

  return (
    <div className="page-shell narrow">
      <div className="content-head">
        <div>
          <span className="eyebrow">Your journeys</span>
          <h1>My bookings</h1>
          <p>Manage upcoming trips and revisit past journeys.</p>
        </div>
        <Button onClick={() => navigate("home")}>Book a new trip</Button>
      </div>
      {!user ? (
        <div className="form-card" style={{ textAlign: "center", padding: 32 }}>
          <p style={{ marginBottom: 16 }}>Log in to view your real bookings from the database.</p>
          <Button onClick={() => navigate("login")}>Log in</Button>
        </div>
      ) : (
        <>
          <div className="tabs">
            {["All", "Upcoming", "Completed", "Cancelled"].map((item) => (
              <button className={tab === item ? "active" : ""} onClick={() => setTab(item)} key={item}>
                {item}
              </button>
            ))}
          </div>
          {loading && <p>Loading bookings...</p>}
          {!loading && filtered.length === 0 && <p>No bookings found in this category.</p>}
          <div className="booking-list">
            {filtered.map((booking) => (
              <article className="booking-card" key={booking.id}>
                <div className="booking-icon">
                  <Ticket />
                </div>
                <div className="booking-main">
                  <small>{booking.bookingCode}</small>
                  <h3>{booking.route}</h3>
                  <p>
                    {booking.operatorName} · {booking.journeyDate} · Seats {booking.seatNumbers}
                  </p>
                </div>
                <div>
                  <Badge
                    tone={
                      booking.status === "CONFIRMED"
                        ? "green"
                        : booking.status === "CANCELLED"
                          ? "red"
                          : "blue"
                    }
                  >
                    {booking.status}
                  </Badge>
                  <strong>₹{Number(booking.totalFare).toLocaleString()}</strong>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSelectedBookingId(booking.id);
                    navigate("booking-detail");
                  }}
                >
                  View details
                </Button>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
