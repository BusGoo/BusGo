import { useState } from "react";
import { Button, Field, InfoRows, SeatMap, SelectField } from "../shared";

export function OperatorSeatWorkspace({ mode }: { mode: "layout" | "trip" }) {
  const [selected, setSelected] = useState<string[]>(["A3", "A4"]);
  const toggle = (seat: string) =>
    setSelected((seats) => (seats.includes(seat) ? seats.filter((item) => item !== seat) : [...seats, seat]));
  const layout = mode === "layout";

  return (
    <>
      <div className="dash-welcome">
        <div>
          <span className="eyebrow">{layout ? "Fleet setup" : "Live trip"}</span>
          <h1>{layout ? "Configure seat layout" : "Trip management"}</h1>
          <p>
            {layout
              ? "Create a reusable layout for each bus."
              : "Review availability and block seats for maintenance or staff."}
          </p>
        </div>
        <Button>{layout ? "Save layout" : "Save changes"}</Button>
      </div>
      <div className="seat-layout operator-seat">
        <section className="panel">
          <div className="form-grid three">
            <SelectField label="Select bus" value="KA 01 AB 2210" />
            <Field label={layout ? "Number of rows" : "Journey date"} placeholder="" value={layout ? "6" : "28 Jun 2025"} />
            <SelectField label={layout ? "Seat type" : "Route"} value={layout ? "Sleeper" : "Bengaluru → Chennai"} />
          </div>
          <SeatMap selected={selected} onToggle={toggle} operator />
        </section>
        <aside className="summary-card">
          <h3>{layout ? "Layout summary" : "Seat statistics"}</h3>
          <InfoRows
            rows={
              layout
                ? [
                    ["Rows", "6"],
                    ["Columns", "4"],
                    ["Total capacity", "24 seats"],
                  ]
                : [
                    ["Available", "18"],
                    ["Booked", "5"],
                    ["Blocked", "1"],
                  ]
            }
          />
          <hr />
          <p className="muted">Selected: {selected.join(", ")}</p>
          <Button variant="secondary">{layout ? "Preview layout" : "Block selected"}</Button>
        </aside>
      </div>
    </>
  );
}
