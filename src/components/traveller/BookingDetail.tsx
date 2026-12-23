import { useEffect, useState } from "react";
import { ArrowLeft, Bus, Download } from "lucide-react";
import { busgoApi, type BookingResponse } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import type { Page } from "../../data";
import { Badge, Button, InfoRows, Modal } from "../shared";

type Navigate = (page: Page) => void;

export function BookingDetail({ navigate }: { navigate: Navigate }) {
  const { selectedBookingId } = useBusGo();
  const [booking, setBooking] = useState<BookingResponse | null>(null);
  const [modal, setModal] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    if (!selectedBookingId) return;
    busgoApi.getBooking(selectedBookingId).then(setBooking).catch(() => setBooking(null));
  }, [selectedBookingId]);

  const handleCancel = async () => {
    if (!booking) return;
    setCancelling(true);
    try {
      const updated = await busgoApi.cancelBooking(booking.id, "Cancelled by traveller");
      setBooking(updated);
      setModal(false);
    } finally {
      setCancelling(false);
    }
  };

  const [fromCity, toCity] = booking?.route.split("→").map((s) => s.trim()) || ["Bengaluru", "Chennai"];

  return (
    <div className="page-shell narrow">
      <button className="back" onClick={() => navigate("bookings")}>
        <ArrowLeft size={17} /> My bookings
      </button>
      <div className="content-head">
        <div>
          <span className="eyebrow">Booking {booking?.bookingCode || ""}</span>
          <h1>Booking details</h1>
        </div>
        <Badge tone={booking?.status === "CANCELLED" ? "red" : "green"}>
          {booking?.status || "LOADING"}
        </Badge>
      </div>
      {booking && (
        <div className="details-grid">
          <section className="form-card">
            <h3>Journey details</h3>
            <div className="detail-route">
              <b>
                {booking.departureTime}
                <br />
                <small>{fromCity}</small>
              </b>
              <span>
                <Bus />
                <i />
              </span>
              <b>
                {booking.arrivalTime}
                <br />
                <small>{toCity}</small>
              </b>
            </div>
            <InfoRows
              rows={[
                ["Journey date", booking.journeyDate],
                ["Bus", `${booking.operatorName} · ${booking.busNumber}`],
                ["Seats", booking.seatNumbers],
              ]}
            />
          </section>
          <section className="form-card">
            <h3>Passenger details</h3>
            <InfoRows
              rows={[
                ...booking.passengers.map((p) => [p.fullName, `Age ${p.age} · Seat ${p.seatNumber}`]),
                ["Total fare", `₹${Number(booking.totalFare).toLocaleString()}`],
              ]}
            />
            <div className="card-actions">
              <Button variant="secondary" icon={<Download size={17} />} onClick={() => window.print()}>
                Ticket
              </Button>
              {booking.status !== "CANCELLED" && booking.status !== "COMPLETED" && (
                <Button variant="danger" onClick={() => setModal(true)}>
                  Cancel booking
                </Button>
              )}
            </div>
          </section>
        </div>
      )}
      {modal && (
        <Modal
          title="Cancel this booking?"
          text="Are you sure you want to cancel this booking? This action cannot be undone."
          close={() => setModal(false)}
        >
          <Button variant="secondary" onClick={() => setModal(false)}>
            Keep booking
          </Button>
          <Button variant="danger" onClick={handleCancel} disabled={cancelling}>
            {cancelling ? "Cancelling..." : "Yes, cancel booking"}
          </Button>
        </Modal>
      )}
    </div>
  );
}
