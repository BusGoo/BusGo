import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { busgoApi, type SeatMapResponse } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import type { Page } from "../../data";
import { Badge, Button, SeatMap } from "../shared";

type Navigate = (page: Page) => void;

export function Seats({ navigate }: { navigate: Navigate }) {
  const { selectedTrip, searchQuery, selectedSeats, setSelectedSeats } = useBusGo();
  const [seatMap, setSeatMap] = useState<SeatMapResponse | null>(null);

  useEffect(() => {
    if (!selectedTrip) return;
    busgoApi
      .getSeatMap(selectedTrip.scheduleId, searchQuery.date)
      .then(setSeatMap)
      .catch(() => setSeatMap(null));
  }, [selectedTrip, searchQuery.date]);

  const toggle = (seat: string) =>
    setSelectedSeats(
      selectedSeats.includes(seat)
        ? selectedSeats.filter((item) => item !== seat)
        : [...selectedSeats, seat]
    );

  const fare = selectedTrip ? Number(selectedTrip.fare) : 980;
  const totalSeats = seatMap?.totalSeats ?? selectedTrip?.totalSeats ?? 24;
  const bookedSeats = seatMap?.bookedSeats ?? [];
  const blockedSeats = seatMap?.blockedSeats ?? [];
  const availableCount = Math.max(0, totalSeats - bookedSeats.length - blockedSeats.length);

  return (
    <div className="page-shell narrow">
      <button className="back" onClick={() => navigate("search")}>
        <ArrowLeft size={17} /> Available buses
      </button>
      <div className="content-head">
        <div>
          <span className="eyebrow">
            {selectedTrip ? `${selectedTrip.operatorName} · ${selectedTrip.busNumber}` : "Select a trip"}
          </span>
          <h1>Choose your seats</h1>
          <p>
            {selectedTrip
              ? `${selectedTrip.source} → ${selectedTrip.destination} · ${searchQuery.date} · ${selectedTrip.departureTime}`
              : "Please go back and select a bus"}
          </p>
        </div>
        <Badge tone="green">{availableCount} seats available</Badge>
      </div>
      <div className="seat-layout">
        <div className="seat-panel">
          <div className="legend">
            <span>
              <i className="available" />
              Available
            </span>
            <span>
              <i className="selected" />
              Selected
            </span>
            <span>
              <i className="booked" />
              Booked
            </span>
            <span>
              <i className="blocked" />
              Blocked
            </span>
          </div>
          <SeatMap
            selected={selectedSeats}
            onToggle={toggle}
            totalSeats={totalSeats}
            bookedSeats={bookedSeats}
            blockedSeats={blockedSeats}
          />
        </div>
        <aside className="summary-card">
          <h3>Your journey</h3>
          <div className="journey-line">
            <b>{selectedTrip?.departureTime || "07:30"}</b>
            <i />
            <b>{selectedTrip?.arrivalTime || "13:15"}</b>
          </div>
          <div className="between">
            <span>{selectedTrip?.source || searchQuery.source}</span>
            <span>{selectedTrip?.destination || searchQuery.destination}</span>
          </div>
          <hr />
          <dl>
            <div>
              <dt>Selected seats</dt>
              <dd>{selectedSeats.join(", ") || "None"}</dd>
            </div>
            <div>
              <dt>Fare per seat</dt>
              <dd>₹{fare.toLocaleString()}</dd>
            </div>
            <div className="total">
              <dt>Total fare</dt>
              <dd>₹{(selectedSeats.length * fare).toLocaleString()}</dd>
            </div>
          </dl>
          <Button onClick={() => navigate("passengers")} disabled={!selectedSeats.length || !selectedTrip}>
            Continue <ArrowRight size={17} />
          </Button>
          <small>Booked and blocked seats cannot be selected.</small>
        </aside>
      </div>
    </div>
  );
}
