import { ArrowRight, Check, Download } from "lucide-react";
import { useBusGo } from "../../context/BusGoContext";
import type { Page } from "../../data";
import { Badge, Button, Logo } from "../shared";

type Navigate = (page: Page) => void;

export function Confirmation({ navigate }: { navigate: Navigate }) {
  const { lastBooking } = useBusGo();
  const [fromCity, toCity] = lastBooking?.route.split("→").map((s) => s.trim()) || ["Bengaluru", "Chennai"];

  return (
    <div className="confirmation">
      <div className="success-mark">
        <Check />
      </div>
      <span className="eyebrow">Reservation complete</span>
      <h1>Booking successful!</h1>
      <p>Your seats are confirmed. We’ve sent the journey details to your email.</p>
      <div className="ticket-card">
        <div className="ticket-top">
          <Logo />
          <Badge tone="green">{lastBooking?.status || "CONFIRMED"}</Badge>
        </div>
        <div className="ticket-route">
          <div>
            <small>FROM</small>
            <h2>{fromCity}</h2>
            <p>
              {lastBooking?.departureTime || "07:30"} · {lastBooking?.journeyDate || ""}
            </p>
          </div>
          <ArrowRight />
          <div>
            <small>TO</small>
            <h2>{toCity}</h2>
            <p>
              {lastBooking?.arrivalTime || "13:15"} · {lastBooking?.journeyDate || ""}
            </p>
          </div>
        </div>
        <div className="ticket-details">
          <div>
            <small>PASSENGERS</small>
            <b>{lastBooking?.passengers?.map((p) => p.fullName).join(", ") || lastBooking?.travellerName || "Passenger"}</b>
          </div>
          <div>
            <small>SEATS</small>
            <b>{lastBooking?.seatNumbers || "-"}</b>
          </div>
          <div>
            <small>BUS</small>
            <b>
              {lastBooking?.operatorName || "BusGo"} · {lastBooking?.busNumber || ""}
            </b>
          </div>
          <div>
            <small>BOOKING ID</small>
            <b>{lastBooking?.bookingCode || "-"}</b>
          </div>
        </div>
        <div className="ticket-bottom">
          <div className="qr">▦</div>
          <div>
            <small>BOARDING NOTE</small>
            <p>Please arrive 20 minutes before departure.</p>
          </div>
          <strong>₹{Number(lastBooking?.totalFare ?? 0).toLocaleString()}</strong>
        </div>
      </div>
      <div className="button-row">
        <Button variant="secondary" onClick={() => navigate("bookings")}>
          My bookings
        </Button>
        <Button icon={<Download size={17} />} onClick={() => window.print()}>
          Download ticket
        </Button>
      </div>
    </div>
  );
}
