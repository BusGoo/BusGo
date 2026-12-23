import { useEffect, useState } from "react";
import { ArrowLeft, Bus, Filter, Settings2, Wifi } from "lucide-react";
import { busgoApi, type TripSummaryResponse } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import type { Page } from "../../data";
import { Button, SelectField } from "../shared";
import { SearchBar } from "./SearchBar";

type Navigate = (page: Page) => void;

function FilterGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="filter-group">
      <h4>{title}</h4>
      {items.map((item, i) => (
        <label key={item}>
          <input type="checkbox" defaultChecked={i === 0} />
          <span>{item}</span>
        </label>
      ))}
    </div>
  );
}

export function SearchResults({ navigate }: { navigate: Navigate }) {
  const { searchQuery, setSelectedTrip, setSelectedSeats } = useBusGo();
  const [trips, setTrips] = useState<TripSummaryResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("Sort: Recommended");

  const loadTrips = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await busgoApi.searchTrips(searchQuery.source, searchQuery.destination, searchQuery.date);
      setTrips(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load buses");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadTrips();
  }, [searchQuery.source, searchQuery.destination, searchQuery.date]);

  const sortedTrips = [...trips].sort((a, b) => {
    if (sortBy === "Fare: Low to high") return a.fare - b.fare;
    if (sortBy === "Departure: Earliest") return a.departureTime.localeCompare(b.departureTime);
    return 0;
  });

  return (
    <div className="page-shell">
      <button className="back" onClick={() => navigate("home")}>
        <ArrowLeft size={17} /> Back to home
      </button>
      <SearchBar compact onSearch={loadTrips} />
      <div className="content-head">
        <div>
          <span className="eyebrow">
            {searchQuery.source || "Any"} → {searchQuery.destination || "Any"} · {searchQuery.date}
          </span>
          <h1>Available buses</h1>
          <p>{loading ? "Searching..." : `${trips.length} buses found for your journey`}</p>
        </div>
        <Button variant="secondary" icon={<Settings2 size={17} />} onClick={loadTrips}>
          Refresh search
        </Button>
      </div>
      <div className="results-layout">
        <aside className="filters">
          <h3>
            <Filter size={18} /> Filters
          </h3>
          <FilterGroup title="Bus type" items={["AC Sleeper", "AC Seater", "Volvo Multi-Axle", "Non-AC Seater"]} />
          <FilterGroup
            title="Departure"
            items={["Before 08:00", "08:00 – 14:00", "14:00 – 20:00", "After 20:00"]}
          />
        </aside>
        <div className="result-list">
          <div className="sort-row">
            <span>Showing best matches</span>
            <SelectField
              value={sortBy}
              onChange={setSortBy}
              options={["Sort: Recommended", "Fare: Low to high", "Departure: Earliest"]}
            />
          </div>
          {error && <p style={{ color: "#dc2626" }}>{error}</p>}
          {!loading && sortedTrips.length === 0 && (
            <p>No active buses match this route. Try clearing source/destination or searching Bengaluru → Chennai.</p>
          )}
          {sortedTrips.map((bus, i) => (
            <article className="bus-card" key={bus.scheduleId}>
              <div className="bus-brand">
                <span>
                  <Bus />
                </span>
                <div>
                  <h3>{bus.operatorName}</h3>
                  <p>
                    {bus.busNumber} · {bus.busType}
                  </p>
                </div>
              </div>
              <div className="timing">
                <strong>{bus.departureTime}</strong>
                <span>
                  <i />
                  {bus.duration || "Direct"}
                  <i />
                </span>
                <strong>{bus.arrivalTime}</strong>
                <small>{bus.source}</small>
                <small>{bus.destination}</small>
              </div>
              <div className="amenities">
                <span>
                  <Wifi size={15} /> {bus.amenities || "Standard"}
                </span>
              </div>
              <div className="fare">
                <small>{bus.availableSeats} seats available</small>
                <strong>₹{Number(bus.fare).toLocaleString()}</strong>
                <span>per seat</span>
                <Button
                  onClick={() => {
                    setSelectedTrip(bus);
                    setSelectedSeats([]);
                    navigate("seats");
                  }}
                >
                  {i === 0 ? "View seats" : "Select seats"}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
