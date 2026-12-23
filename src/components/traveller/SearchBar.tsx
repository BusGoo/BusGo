import { CalendarDays, MapPin, Search } from "lucide-react";
import { Button, Field } from "../shared";

export function SearchBar({ onSearch, compact = false }: { onSearch: () => void; compact?: boolean }) {
  return (
    <div className={`search-panel ${compact ? "search-compact" : ""}`}>
      <Field label="From" placeholder="Bengaluru" icon={<MapPin size={18} />} value="Bengaluru" />
      <button className="swap">↔</button>
      <Field label="To" placeholder="Chennai" icon={<MapPin size={18} />} value="Chennai" />
      <Field label="Journey date" placeholder="28 Jun 2025" icon={<CalendarDays size={18} />} value="28 Jun 2025" />
      <Button onClick={onSearch} icon={<Search size={18} />}>
        Search buses
      </Button>
    </div>
  );
}
