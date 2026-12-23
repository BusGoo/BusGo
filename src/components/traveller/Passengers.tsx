import { useState } from "react";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { busgoApi, type PassengerDto } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import type { Page } from "../../data";
import { Button, Field, SelectField } from "../shared";

type Navigate = (page: Page) => void;

export function Passengers({ navigate }: { navigate: Navigate }) {
  const { user, logout, selectedTrip, searchQuery, selectedSeats, setLastBooking } = useBusGo();
  const [forms, setForms] = useState<PassengerDto[]>(() =>
    selectedSeats.map((seat, i) => ({
      fullName: i === 0 && user ? user.fullName : "",
      age: 25,
      gender: "Female",
      seatNumber: seat,
    }))
  );
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isNonTraveller = Boolean(user && user.role !== "TRAVELLER");

  const updateField = (idx: number, patch: Partial<PassengerDto>) => {
    setForms((prev) => prev.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };

  const handleConfirm = async () => {
    if (!selectedTrip) {
      setError("No trip selected.");
      return;
    }
    if (!user) {
      setError("Please log in as a traveller before booking.");
      return;
    }
    if (user.role !== "TRAVELLER") {
      setError(`You are logged in as ${user.role.toLowerCase()} (${user.email}). Please log in with a traveller account to book tickets.`);
      return;
    }
    if (forms.some((f) => !f.fullName.trim() || f.age < 1)) {
      setError("Please enter valid name and age for every passenger.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const booking = await busgoApi.createBooking({
        scheduleId: selectedTrip.scheduleId,
        journeyDate: searchQuery.date,
        passengers: forms,
      });
      setLastBooking(booking);
      navigate("confirmation");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed");
    } finally {
      setSubmitting(false);
    }
  };

  const fare = selectedTrip ? Number(selectedTrip.fare) : 0;

  return (
    <div className="page-shell narrow">
      <button className="back" onClick={() => navigate("seats")}>
        <ArrowLeft size={17} /> Seat selection
      </button>
      <div className="content-head">
        <div>
          <span className="eyebrow">Almost there</span>
          <h1>Enter passenger details</h1>
          <p>Please enter details as shown on a valid ID.</p>
        </div>
      </div>
      {(error || isNonTraveller) && (
        <div style={{ marginBottom: 16, color: "#dc2626", fontSize: 14 }}>
          {error ||
            `You are currently logged in as ${user?.role.toLowerCase()} (${user?.email}). Please switch to a traveller account to book tickets.`}{" "}
          {(!user || isNonTraveller) && (
            <button
              style={{ textDecoration: "underline", marginLeft: 8 }}
              onClick={() => {
                if (isNonTraveller) logout();
                navigate("login");
              }}
            >
              {isNonTraveller ? "Switch to traveller login" : "Go to login"}
            </button>
          )}
        </div>
      )}
      <div className="form-layout">
        <div>
          {forms.map((p, i) => (
            <section className="form-card" key={p.seatNumber}>
              <div className="form-title">
                <span>{i + 1}</span>
                <div>
                  <h3>Passenger {i + 1}</h3>
                  <p>
                    Seat {p.seatNumber} · {selectedTrip?.busType || "Bus"}
                  </p>
                </div>
              </div>
              <div className="form-grid">
                <Field
                  label="Full name"
                  placeholder="Enter passenger name"
                  value={p.fullName}
                  onChange={(fullName) => updateField(i, { fullName })}
                />
                <Field
                  label="Age"
                  placeholder="Age"
                  type="number"
                  value={String(p.age)}
                  onChange={(val) => updateField(i, { age: Number(val) || 0 })}
                />
                <SelectField
                  label="Gender"
                  value={p.gender}
                  options={["Female", "Male", "Prefer not to say"]}
                  onChange={(gender) => updateField(i, { gender })}
                />
              </div>
            </section>
          ))}
        </div>
        <aside className="summary-card sticky">
          <h3>Booking summary</h3>
          <p className="summary-route">
            <b>{selectedTrip?.source || searchQuery.source}</b>
            <ArrowRight size={16} />
            <b>{selectedTrip?.destination || searchQuery.destination}</b>
          </p>
          <dl>
            <div>
              <dt>Date</dt>
              <dd>{searchQuery.date}</dd>
            </div>
            <div>
              <dt>Bus</dt>
              <dd>{selectedTrip?.busNumber || "-"}</dd>
            </div>
            <div>
              <dt>Seats</dt>
              <dd>{selectedSeats.join(", ")}</dd>
            </div>
            <div className="total">
              <dt>Total</dt>
              <dd>₹{(selectedSeats.length * fare).toLocaleString()}</dd>
            </div>
          </dl>
          <div className="payment-note">
            <LockKeyhole size={18} />
            <span>
              <b>Payment step</b> will be available here when configured.
            </span>
          </div>
          <Button onClick={handleConfirm} disabled={submitting || !selectedSeats.length}>
            {submitting ? "Confirming..." : "Proceed to booking"}
          </Button>
        </aside>
      </div>
    </div>
  );
}
