import { ArrowLeft, Bus, Filter, Settings2, Wifi } from "lucide-react";
import { busResults, type Page } from "../../data";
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
          <small>{18 - i * 3}</small>
        </label>
      ))}
    </div>
  );
}

export function SearchResults({ navigate }: { navigate: Navigate }) {
  return (
    <div className="page-shell">
      <button className="back" onClick={() => navigate("home")}>
        <ArrowLeft size={17} /> Back to home
      </button>
      <SearchBar compact onSearch={() => {}} />
      <div className="content-head">
        <div>
          <span className="eyebrow">Bengaluru → Chennai · 28 Jun</span>
          <h1>Available buses</h1>
          <p>32 buses found for your journey</p>
        </div>
        <Button variant="secondary" icon={<Settings2 size={17} />}>
          Modify search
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
              value="Sort: Recommended"
              options={["Sort: Recommended", "Fare: Low to high", "Departure: Earliest"]}
            />
          </div>
          {busResults.map((bus, i) => (
            <article className="bus-card" key={bus.number}>
              <div className="bus-brand">
                <span>
                  <Bus />
                </span>
                <div>
                  <h3>{bus.operator}</h3>
                  <p>
                    {bus.number} · {bus.type}
                  </p>
                </div>
              </div>
              <div className="timing">
                <strong>{bus.depart}</strong>
                <span>
                  <i />
                  {bus.duration}
                  <i />
                </span>
                <strong>{bus.arrive}</strong>
                <small>Bengaluru</small>
                <small>Chennai</small>
              </div>
              <div className="amenities">
                <span>
                  <Wifi size={15} /> Wi-Fi
                </span>
                <span>AC</span>
                <span>Charging</span>
              </div>
              <div className="fare">
                <small>{bus.seats} seats available</small>
                <strong>₹{bus.fare.toLocaleString()}</strong>
                <span>per seat</span>
                <Button onClick={() => navigate("seats")}>{i === 0 ? "View seats" : "Select seats"}</Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
