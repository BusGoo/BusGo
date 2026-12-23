import { Download, Ticket, TrendingUp, Users, X } from "lucide-react";
import { Button, Chart, StatCard } from "../shared";

export function AdminReports() {
  return (
    <>
      <div className="dash-welcome">
        <div>
          <span className="eyebrow">Analytics</span>
          <h1>System reports</h1>
          <p>Platform-wide trends and network performance.</p>
        </div>
        <Button icon={<Download size={17} />}>Generate report</Button>
      </div>
      <div className="stats">
        <StatCard label="Total bookings" value="84,291" trend="+11.6%" icon={Ticket} />
        <StatCard label="Cancelled" value="2,104" trend="2.5% rate" icon={X} />
        <StatCard label="Operators" value="186" trend="+8.7%" icon={TrendingUp} />
        <StatCard label="Occupancy" value="78%" trend="+4.2%" icon={Users} />
      </div>
      <div className="dash-grid">
        <section className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h3>Monthly bookings</h3>
              <p>Completed reservations over time</p>
            </div>
          </div>
          <Chart />
        </section>
        <section className="panel chart-panel">
          <div className="panel-head">
            <div>
              <h3>Operator activity</h3>
              <p>Top-performing segments</p>
            </div>
          </div>
          <Chart bars={[70, 44, 82, 55, 66, 48, 74]} />
        </section>
      </div>
    </>
  );
}
