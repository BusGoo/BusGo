import { useEffect, useState } from "react";
import { ArrowRight, Bus, CalendarDays, Download, Ticket, TrendingUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { busgoApi, type BookingResponse, type OperatorDashboardResponse } from "../../api/busgoApi";
import { Badge, Button, Chart, DataTable, SelectField, StatCard } from "../shared";

export function OperatorDashboard() {
  const [dash, setDash] = useState<OperatorDashboardResponse | null>(null);
  const [recentBookings, setRecentBookings] = useState<BookingResponse[]>([]);

  useEffect(() => {
    busgoApi.operatorDashboard().then(setDash).catch(() => {});
    busgoApi.operatorBookings().then((b) => setRecentBookings(b.slice(0, 5))).catch(() => {});
  }, []);

  const stats: [string, string, string, LucideIcon][] = [
    ["Total buses", String(dash?.totalBuses ?? 0), "Registered fleet", Bus],
    ["Active schedules", String(dash?.totalSchedules ?? 0), `${dash?.totalRoutes ?? 0} routes`, CalendarDays],
    ["Total bookings", String(dash?.totalBookings ?? 0), "All time", Ticket],
    ["Revenue", `₹${Number(dash?.totalRevenue ?? 0).toLocaleString()}`, "Confirmed trips", TrendingUp],
  ];

  return (
    <>
      <div className="dash-welcome">
        <div>
          <Badge tone="green">Verified operator</Badge>
          <h1>Operator Dashboard</h1>
          <p>Here’s what’s happening across your fleet today.</p>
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
              <h3>Fleet summary</h3>
              <p>Live distribution</p>
            </div>
          </div>
          <div className="donut">
            <div>
              <strong>{dash?.totalBuses ?? 0}</strong>
              <span>buses</span>
            </div>
          </div>
          <div className="legend-list">
            <span>
              <i className="blue" />
              Routes <b>{dash?.totalRoutes ?? 0}</b>
            </span>
            <span>
              <i className="pale" />
              Schedules <b>{dash?.totalSchedules ?? 0}</b>
            </span>
          </div>
        </section>
      </div>
      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>Recent bookings</h3>
            <p>Latest updates for your fleet</p>
          </div>
          <Button variant="ghost">
            View all <ArrowRight size={16} />
          </Button>
        </div>
        <DataTable
          columns={["Booking ID", "Traveller", "Route", "Date", "Status"]}
          rows={recentBookings.map((b) => [
            b.bookingCode,
            b.travellerName,
            b.route,
            b.journeyDate,
            b.status,
          ])}
        />
      </section>
    </>
  );
}
