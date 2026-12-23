export function SeatMap({
  selected,
  onToggle,
  operator = false,
  bookedSeats = ["A1", "B3", "C2", "E4"],
  blockedSeats = ["D1"],
  totalSeats = 24,
}: {
  selected: string[];
  onToggle: (seat: string) => void;
  operator?: boolean;
  bookedSeats?: string[];
  blockedSeats?: string[];
  totalSeats?: number;
}) {
  const seats = Array.from(
    { length: totalSeats },
    (_, i) => `${String.fromCharCode(65 + Math.floor(i / 4))}${(i % 4) + 1}`,
  );
  const booked = bookedSeats;
  const blocked = blockedSeats;

  return (
    <div className="coach">
      <div className="coach-front">
        <span>Front of bus</span>
        <span className="wheel">◯</span>
      </div>
      <div className="seat-grid">
        {seats.map((seat, i) => {
          const state = booked.includes(seat)
            ? "booked"
            : blocked.includes(seat)
              ? "blocked"
              : selected.includes(seat)
                ? "selected"
                : "available";
          return (
            <button
              key={seat}
              className={`seat ${state} ${i % 4 === 2 ? "aisle" : ""}`}
              disabled={!operator && state !== "available" && state !== "selected"}
              onClick={() => state !== "booked" && onToggle(seat)}
            >
              <span />
              {seat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
