import { useEffect, useState } from "react";
import { ArrowRight, Bus, Download, Ticket, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { busgoApi, type AdminDashboardResponse, type BookingResponse } from "../../api/busgoApi";
import { Badge, Button, Chart, DataTable, SelectField, StatCard } from "../shared";

export function AdminDashboard() {
  const [dash, setDash] = useState<AdminDashboardResponse | null>(null);
  const [bookings, setBookings] = useState<BookingResponse[]>([]);

  useEffect(() => {
    busgoApi.adminDashboard().then(setDash).catch(() => {});
    busgoApi.adminBookings().then((b) => setBookings(b.slice(0, 5))).catch(() => {});
  }, []);

  const stats: [string, string, string, LucideIcon][] = [
    ["Travellers", String(dash?.totalTravellers ?? 0), "Registered accounts", Users],
    ["Bus operators", String(dash?.totalOperators ?? 0), `${dash?.pendingOperators ?? 0} pending`, Bus],
    ["Registered buses", String(dash?.totalBuses ?? 0), "Across all operators", Bus],
    ["Total bookings", String(dash?.totalBookings ?? 0), `₹${Number(dash?.totalRevenue ?? 0).toLocaleString()}`, Ticket],
  ];

  return (
    <>
      <div className="dash-welcome">
        <div>
          <Badge tone="blue">Live platform</Badge>
          <h1>Admin Dashboard</h1>
          <p>A complete view of BusGo’s network performance.</p>
        </div>
        <Button icon={<Download size={17} />} onClick={() => window.print()}>
          Generate report
        </Button>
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
              <h3>Platform summary</h3>
              <p>Live distribution</p>
            </div>
          </div>
          <div className="donut">
            <div>
              <strong>{dash?.totalOperators ?? 0}</strong>
              <span>operators</span>
            </div>
          </div>
          <div className="legend-list">
            <span>
              <i className="blue" />
              Pending verification <b>{dash?.pendingOperators ?? 0}</b>
            </span>
            <span>
              <i className="pale" />
              Open complaints <b>{dash?.openComplaints ?? 0}</b>
            </span>
          </div>
        </section>
      </div>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Recent bookings</h3>
            <p>Latest reservations across the platform</p>
          </div>
          <Button variant="ghost">
            View all <ArrowRight size={16} />
          </Button>
        </div>
        <DataTable
          columns={["Booking ID", "Traveller", "Operator", "Route", "Status"]}
          rows={bookings.map((b) => [b.bookingCode, b.travellerName, b.operatorName, b.route, b.status])}
        />
      </section>
    </>
  );
}
