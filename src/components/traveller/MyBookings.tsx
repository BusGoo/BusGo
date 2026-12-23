import { useState } from "react";
import { Ticket } from "lucide-react";
import { bookings, type Page } from "../../data";
import { Badge, Button } from "../shared";

type Navigate = (page: Page) => void;

export function MyBookings({ navigate }: { navigate: Navigate }) {
  const [tab, setTab] = useState("All");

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
      <div className="tabs">
        {["All", "Upcoming", "Completed", "Cancelled"].map((item) => (
          <button className={tab === item ? "active" : ""} onClick={() => setTab(item)} key={item}>
            {item}
          </button>
        ))}
      </div>
      <div className="booking-list">
        {bookings
          .filter((booking) => tab === "All" || booking.status === tab.replace("Upcoming", "Confirmed"))
          .map((booking) => (
            <article className="booking-card" key={booking.id}>
              <div className="booking-icon">
                <Ticket />
              </div>
              <div className="booking-main">
                <small>{booking.id}</small>
                <h3>{booking.route}</h3>
                <p>
                  {booking.operator} · {booking.date} · Seats {booking.seats}
                </p>
              </div>
              <div>
                <Badge
                  tone={
                    booking.status === "Confirmed" ? "green" : booking.status === "Cancelled" ? "red" : "blue"
                  }
                >
                  {booking.status}
                </Badge>
                <strong>{booking.fare}</strong>
              </div>
              <Button variant="secondary" onClick={() => navigate("booking-detail")}>
                View details
              </Button>
            </article>
          ))}
      </div>
    </div>
  );
}
