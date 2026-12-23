import { CalendarDays, MapPin, Search } from "lucide-react";
import { useBusGo } from "../../context/BusGoContext";
import { Button, Field } from "../shared";

export function SearchBar({ onSearch, compact = false }: { onSearch: () => void; compact?: boolean }) {
  const { searchQuery, setSearchQuery } = useBusGo();

  const swapCities = () => {
    setSearchQuery({
      ...searchQuery,
      source: searchQuery.destination,
      destination: searchQuery.source,
    });
  };

  return (
    <div className={`search-panel ${compact ? "search-compact" : ""}`}>
      <Field
        label="From"
        placeholder="Bengaluru"
        icon={<MapPin size={18} />}
        value={searchQuery.source}
        onChange={(source) => setSearchQuery({ ...searchQuery, source })}
      />
      <button className="swap" type="button" onClick={swapCities}>
        ↔
      </button>
      <Field
        label="To"
        placeholder="Chennai"
        icon={<MapPin size={18} />}
        value={searchQuery.destination}
        onChange={(destination) => setSearchQuery({ ...searchQuery, destination })}
      />
      <Field
        label="Journey date"
        placeholder="YYYY-MM-DD"
        type="date"
        icon={<CalendarDays size={18} />}
        value={searchQuery.date}
        onChange={(date) => setSearchQuery({ ...searchQuery, date })}
      />
      <Button onClick={onSearch} icon={<Search size={18} />}>
        Search buses
      </Button>
    </div>
  );
}
