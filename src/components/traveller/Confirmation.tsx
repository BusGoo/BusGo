import { ArrowRight, Check, Download } from "lucide-react";
import type { Page } from "../../data";
import { Badge, Button, Logo } from "../shared";

type Navigate = (page: Page) => void;

export function Confirmation({ navigate }: { navigate: Navigate }) {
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
          <Badge tone="green">Confirmed</Badge>
        </div>
        <div className="ticket-route">
          <div>
            <small>FROM</small>
            <h2>Bengaluru</h2>
            <p>07:30 · 28 Jun 2025</p>
          </div>
          <ArrowRight />
          <div>
            <small>TO</small>
            <h2>Chennai</h2>
            <p>13:15 · 28 Jun 2025</p>
          </div>
        </div>
        <div className="ticket-details">
          <div>
            <small>PASSENGERS</small>
            <b>Maya Kapoor + 1</b>
          </div>
          <div>
            <small>SEATS</small>
            <b>A3, A4</b>
          </div>
          <div>
            <small>BUS</small>
            <b>BlueLine · BG 201</b>
          </div>
          <div>
            <small>BOOKING ID</small>
            <b>BG-826401</b>
          </div>
        </div>
        <div className="ticket-bottom">
          <div className="qr">▦</div>
          <div>
            <small>BOARDING NOTE</small>
            <p>Please arrive 20 minutes before departure.</p>
          </div>
          <strong>₹1,960</strong>
        </div>
      </div>
      <div className="button-row">
        <Button variant="secondary" onClick={() => navigate("bookings")}>
          My bookings
        </Button>
        <Button icon={<Download size={17} />}>Download ticket</Button>
      </div>
    </div>
  );
}
