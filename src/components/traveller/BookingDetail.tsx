import { useState } from "react";
import { ArrowLeft, Bus, Download } from "lucide-react";
import type { Page } from "../../data";
import { Badge, Button, InfoRows, Modal } from "../shared";

type Navigate = (page: Page) => void;

export function BookingDetail({ navigate }: { navigate: Navigate }) {
  const [modal, setModal] = useState(false);

  return (
    <div className="page-shell narrow">
      <button className="back" onClick={() => navigate("bookings")}>
        <ArrowLeft size={17} /> My bookings
      </button>
      <div className="content-head">
        <div>
          <span className="eyebrow">Booking BG-826401</span>
          <h1>Booking details</h1>
        </div>
        <Badge tone="green">Confirmed</Badge>
      </div>
      <div className="details-grid">
        <section className="form-card">
          <h3>Journey details</h3>
          <div className="detail-route">
            <b>
              07:30
              <br />
              <small>Bengaluru</small>
            </b>
            <span>
              <Bus />
              <i />
            </span>
            <b>
              13:15
              <br />
              <small>Chennai</small>
            </b>
          </div>
          <InfoRows
            rows={[
              ["Journey date", "28 Jun 2025"],
              ["Bus", "BlueLine Express · BG 201"],
              ["Bus type", "AC Sleeper"],
              ["Seats", "A3, A4"],
            ]}
          />
        </section>
        <section className="form-card">
          <h3>Passenger details</h3>
          <InfoRows
            rows={[
              ["Maya Kapoor", "Age 28 · Seat A3"],
              ["Aarav Kapoor", "Age 31 · Seat A4"],
              ["Total fare", "₹1,960"],
            ]}
          />
          <div className="card-actions">
            <Button variant="secondary" icon={<Download size={17} />}>
              Ticket
            </Button>
            <Button variant="danger" onClick={() => setModal(true)}>
              Cancel booking
            </Button>
          </div>
        </section>
      </div>
      {modal && (
        <Modal
          title="Cancel this booking?"
          text="Are you sure you want to cancel this booking? This action cannot be undone. The applicable policy will be shown before confirmation."
          close={() => setModal(false)}
        >
          <Button variant="secondary" onClick={() => setModal(false)}>
            Keep booking
          </Button>
          <Button variant="danger" onClick={() => setModal(false)}>
            Yes, cancel booking
          </Button>
        </Modal>
      )}
    </div>
  );
}
