import { ArrowRight, Bus, CalendarDays, Download, Ticket, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge, Button, Chart, DataTable, SelectField, StatCard } from "../shared";

export function OperatorDashboard() {
  const stats: [string, string, string, LucideIcon][] = [
    ["Total buses", "18", "2 this month", Bus],
    ["Upcoming trips", "42", "Next 7 days", CalendarDays],
    ["Total bookings", "1,284", "+12.4%", Ticket],
    ["Revenue", "₹8.42L", "+8.7%", TrendingUp],
  ];

  return (
    <>
      <div className="dash-welcome">
        <div>
          <Badge tone="green">Verified operator</Badge>
          <h1>Good morning, BlueLine.</h1>
          <p>Here’s what’s happening across your fleet today.</p>
        </div>
        <Button icon={<Download size={17} />}>Generate report</Button>
      </div>
      <div className="stats">
        {stats.map(([label, value, trend, Icon]) => (
          <StatCard key={label} label={label} value={value} trend={trend} icon={Icon} />
        ))}
      </div>
      <div className="dash-grid">
        <section className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h3>Revenue overview</h3>
              <p>Monthly earnings across all routes</p>
            </div>
            <SelectField value="Last 7 months" />
          </div>
          <Chart />
        </section>
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Seat occupancy</h3>
              <p>Live distribution</p>
            </div>
          </div>
          <div className="donut">
            <div>
              <strong>78%</strong>
              <span>occupied</span>
            </div>
          </div>
          <div className="legend-list">
            <span>
              <i className="blue" />
              Active <b>624</b>
            </span>
            <span>
              <i className="pale" />
              Remaining <b>176</b>
            </span>
          </div>
        </section>
      </div>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Recent bookings</h3>
            <p>Latest updates requiring your attention</p>
          </div>
          <Button variant="ghost">
            View all <ArrowRight size={16} />
          </Button>
        </div>
        <DataTable
          columns={["Booking ID", "Traveller", "Route", "Date", "Status"]}
          rows={[
            ["BG-826401", "Maya Kapoor", "Bengaluru → Chennai", "28 Jun", "Confirmed"],
            ["BG-826389", "Rohan Das", "Chennai → Kochi", "28 Jun", "Confirmed"],
            ["BG-826372", "Sara Ali", "Mumbai → Pune", "29 Jun", "Pending"],
          ]}
        />
      </section>
    </>
  );
}
