import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import type { Page } from "../../data";
import { Button, Field, SelectField } from "../shared";

type Navigate = (page: Page) => void;

export function Passengers({ navigate }: { navigate: Navigate }) {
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
      <div className="form-layout">
        <div>
          {["A3", "A4"].map((seat, i) => (
            <section className="form-card" key={seat}>
              <div className="form-title">
                <span>{i + 1}</span>
                <div>
                  <h3>Passenger {i + 1}</h3>
                  <p>Seat {seat} · AC Sleeper</p>
                </div>
              </div>
              <div className="form-grid">
                <Field label="Full name" placeholder="Enter passenger name" />
                <Field label="Age" placeholder="Age" type="number" />
                <SelectField
                  label="Gender"
                  value="Select gender"
                  options={["Select gender", "Female", "Male", "Prefer not to say"]}
                />
              </div>
            </section>
          ))}
        </div>
        <aside className="summary-card sticky">
          <h3>Booking summary</h3>
          <p className="summary-route">
            <b>Bengaluru</b>
            <ArrowRight size={16} />
            <b>Chennai</b>
          </p>
          <dl>
            <div>
              <dt>Date</dt>
              <dd>28 Jun 2025</dd>
            </div>
            <div>
              <dt>Bus</dt>
              <dd>BG 201</dd>
            </div>
            <div>
              <dt>Seats</dt>
              <dd>A3, A4</dd>
            </div>
            <div className="total">
              <dt>Total</dt>
              <dd>₹1,960</dd>
            </div>
          </dl>
          <div className="payment-note">
            <LockKeyhole size={18} />
            <span>
              <b>Payment step</b> will be available here when configured.
            </span>
          </div>
          <Button onClick={() => navigate("confirmation")}>Proceed to booking</Button>
        </aside>
      </div>
    </div>
  );
}
