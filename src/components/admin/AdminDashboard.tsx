import { ArrowRight, Bus, Download, Ticket, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge, Button, Chart, DataTable, SelectField, StatCard } from "../shared";

export function AdminDashboard() {
  const stats: [string, string, string, LucideIcon][] = [
    ["Travellers", "24,860", "+9.2%", Users],
    ["Bus operators", "186", "14 pending", Bus],
    ["Registered buses", "1,042", "+22 this month", Bus],
    ["Total bookings", "84,291", "+11.6%", Ticket],
  ];

  return (
    <>
      <div className="dash-welcome">
        <div>
          <Badge tone="blue">Live platform</Badge>
          <h1>Admin Dashboard</h1>
          <p>A complete view of BusGo’s network performance.</p>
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
              <h3>Platform activity</h3>
              <p>Bookings across the last seven months</p>
            </div>
            <SelectField value="Last 7 months" />
          </div>
          <Chart />
        </section>
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Operator status</h3>
              <p>Live distribution</p>
            </div>
          </div>
          <div className="donut">
            <div>
              <strong>86%</strong>
              <span>verified</span>
            </div>
          </div>
          <div className="legend-list">
            <span>
              <i className="blue" />
              Active <b>160</b>
            </span>
            <span>
              <i className="pale" />
              Remaining <b>26</b>
            </span>
          </div>
        </section>
      </div>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Recent platform activity</h3>
            <p>Latest updates requiring your attention</p>
          </div>
          <Button variant="ghost">
            View all <ArrowRight size={16} />
          </Button>
        </div>
        <DataTable
          columns={["Activity", "User", "Date", "Status"]}
          rows={[
            ["New operator registration", "Skyway Coaches", "Today, 10:24", "Pending"],
            ["Booking completed", "Maya Kapoor", "Today, 09:18", "Confirmed"],
            ["Complaint resolved", "WestRide", "Yesterday", "Resolved"],
          ]}
        />
      </section>
    </>
  );
}
