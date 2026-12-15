import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Bus,
  CalendarDays,
  Check,
  ChevronDown,
  CircleUserRound,
  Clock3,
  Download,
  Filter,
  LayoutDashboard,
  MoreHorizontal,
  Printer,
  Search,
  ShieldCheck,
  Ticket,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { adminNav, operatorNav } from "../data";
import { Badge, Button, Field, InfoRows, Logo, SelectField } from "./ui";
import { SeatMap } from "./Traveller";

export function PortalAuth({
  role,
  enter,
  exit,
}: {
  role: "operator" | "admin";
  enter: () => void;
  exit: () => void;
}) {
  const [mode, setMode] = useState<"login" | "register" | "pending">("login");
  const operator = role === "operator";
  if (mode === "pending") {
    return (
      <div className="portal-auth">
        <div className="portal-brand"><Logo light /><button onClick={exit}><ArrowLeft /> Traveller site</button></div>
        <div className="pending-card">
          <span className="pending-icon"><Clock3 /></span><Badge tone="orange">Verification pending</Badge>
          <h1>We’re reviewing your account</h1>
          <p>Your operator registration has been received. An Admin must verify and activate your account before you can log in.</p>
          <InfoRows rows={[["Company", "BlueLine Express"], ["Application ID", "OP-2025-1842"], ["Status", "Pending verification"]]} />
          <Button variant="secondary" onClick={() => setMode("login")}>Back to operator login</Button>
        </div>
      </div>
    );
  }
  const register = operator && mode === "register";
  return (
    <div className="portal-auth">
      <div className="portal-brand"><Logo light /><button onClick={exit}><ArrowLeft /> Traveller site</button></div>
      <div className="portal-auth-grid">
        <section>
          <Badge>{operator ? "BUSGO FOR OPERATORS" : "SECURE ADMIN ACCESS"}</Badge>
          <h1>{register ? "Grow your bus business with BusGo." : operator ? "Keep your fleet moving." : "Run the network with confidence."}</h1>
          <p>{register ? "Register your company, complete verification, and reach more travellers." : operator ? "Trips, passengers, schedules and revenue—all in one place." : "Monitor operators, bookings and platform operations from one secure console."}</p>
          <div className="portal-points"><span><Check /> Real-time operational insights</span><span><Check /> Role-based secure access</span><span><Check /> Clear issue and complaint tracking</span></div>
        </section>
        <div className="auth-form portal-form">
          <span className="eyebrow">{register ? "Operator registration" : operator ? "Operator portal" : "Admin console"}</span>
          <h2>{register ? "Register as an operator" : operator ? "Welcome back" : "Admin login"}</h2>
          <p>{register ? "Your application will be reviewed by an Admin." : "Enter your credentials to continue."}</p>
          <div className="auth-fields">
            {register && <><Field label="Owner name" placeholder="Full legal name" /><Field label="Company / travels name" placeholder="Registered company name" /></>}
            <Field label={operator ? "Email address" : "Admin email / username"} placeholder={operator ? "operator@company.com" : "admin@busgo.com"} type="email" />
            {register && <><Field label="Mobile number" placeholder="+91 98765 43210" /><Field label="Business / permit details" placeholder="Permit or registration reference" /></>}
            <Field label="Password" placeholder="Enter password" type="password" />
            {register && <Field label="Confirm password" placeholder="Re-enter password" type="password" />}
          </div>
          <div className="account-message"><ShieldCheck /><span>{operator ? "Only verified and active operators can log in. Pending, suspended or deactivated accounts are restricted." : "This portal is restricted to authorized BusGo administrators."}</span></div>
          <Button className="full" onClick={() => register ? setMode("pending") : enter()}>{register ? "Register as operator" : operator ? "Log in to dashboard" : "Login as Admin"} <ArrowRight size={17} /></Button>
          {operator && <p className="auth-switch">{register ? "Already registered?" : "New operator?"} <button onClick={() => setMode(register ? "login" : "register")}>{register ? "Log in" : "Register company"}</button></p>}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, trend, icon: Icon }: { label: string; value: string; trend?: string; icon: LucideIcon }) {
  return <article className="stat-card"><div><span>{label}</span><strong>{value}</strong>{trend && <small><TrendingUp size={14} /> {trend}</small>}</div><i><Icon /></i></article>;
}

function DataTable({ columns, rows, actions = true }: { columns: string[]; rows: string[][]; actions?: boolean }) {
  return (
    <div className="table-wrap">
      <table>
        <thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}{actions && <th>Actions</th>}</tr></thead>
        <tbody>{rows.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((value, columnIndex) => (
              <td key={columnIndex}>
                {columnIndex === row.length - 1 && ["Active", "Confirmed", "Pending", "Open", "Verified", "Resolved"].some((status) => value.includes(status))
                  ? <Badge tone={value.includes("Pending") || value.includes("Open") ? "orange" : "green"}>{value}</Badge>
                  : value}
              </td>
            ))}
            {actions && <td><button className="icon-btn"><MoreHorizontal /></button></td>}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function Chart({ bars = [38, 55, 44, 72, 60, 84, 70] }: { bars?: number[] }) {
  return <div className="chart">{bars.map((value, i) => <div key={i}><span style={{ height: `${value}%` }} /><small>{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"][i]}</small></div>)}</div>;
}

function Dashboard({ role }: { role: "operator" | "admin" }) {
  const operator = role === "operator";
  const stats: [string, string, string, LucideIcon][] = operator
    ? [["Total buses", "18", "2 this month", Bus], ["Upcoming trips", "42", "Next 7 days", CalendarDays], ["Total bookings", "1,284", "+12.4%", Ticket], ["Revenue", "₹8.42L", "+8.7%", TrendingUp]]
    : [["Travellers", "24,860", "+9.2%", Users], ["Bus operators", "186", "14 pending", Bus], ["Registered buses", "1,042", "+22 this month", Bus], ["Total bookings", "84,291", "+11.6%", Ticket]];
  return (
    <>
      <div className="dash-welcome"><div><Badge tone={operator ? "green" : "blue"}>{operator ? "Verified operator" : "Live platform"}</Badge><h1>{operator ? "Good morning, BlueLine." : "Admin Dashboard"}</h1><p>{operator ? "Here’s what’s happening across your fleet today." : "A complete view of BusGo’s network performance."}</p></div><Button icon={<Download size={17} />}>Generate report</Button></div>
      <div className="stats">{stats.map(([label, value, trend, Icon]) => <StatCard key={label} label={label} value={value} trend={trend} icon={Icon} />)}</div>
      <div className="dash-grid">
        <section className="panel chart-panel"><div className="panel-head"><div><h3>{operator ? "Revenue overview" : "Platform activity"}</h3><p>{operator ? "Monthly earnings across all routes" : "Bookings across the last seven months"}</p></div><SelectField value="Last 7 months" /></div><Chart /></section>
        <section className="panel"><div className="panel-head"><div><h3>{operator ? "Seat occupancy" : "Operator status"}</h3><p>Live distribution</p></div></div><div className="donut"><div><strong>{operator ? "78%" : "86%"}</strong><span>{operator ? "occupied" : "verified"}</span></div></div><div className="legend-list"><span><i className="blue" />Active <b>{operator ? "624" : "160"}</b></span><span><i className="pale" />Remaining <b>{operator ? "176" : "26"}</b></span></div></section>
      </div>
      <section className="panel">
        <div className="panel-head"><div><h3>{operator ? "Recent bookings" : "Recent platform activity"}</h3><p>Latest updates requiring your attention</p></div><Button variant="ghost">View all <ArrowRight size={16} /></Button></div>
        <DataTable columns={operator ? ["Booking ID", "Traveller", "Route", "Date", "Status"] : ["Activity", "User", "Date", "Status"]} rows={operator ? [["BG-826401", "Maya Kapoor", "Bengaluru → Chennai", "28 Jun", "Confirmed"], ["BG-826389", "Rohan Das", "Chennai → Kochi", "28 Jun", "Confirmed"], ["BG-826372", "Sara Ali", "Mumbai → Pune", "29 Jun", "Pending"]] : [["New operator registration", "Skyway Coaches", "Today, 10:24", "Pending"], ["Booking completed", "Maya Kapoor", "Today, 09:18", "Confirmed"], ["Complaint resolved", "WestRide", "Yesterday", "Resolved"]]} />
      </section>
    </>
  );
}

type PanelConfig = {
  eyebrow: string;
  title: string;
  desc: string;
  button?: string;
  columns: string[];
  rows: string[][];
};

const panelConfigs: Record<string, PanelConfig> = {
  "operator-buses": { eyebrow: "Fleet", title: "Manage my buses", desc: "Add, update and configure your registered fleet.", button: "Add new bus", columns: ["Bus number", "Bus type", "Capacity", "Amenities", "Status"], rows: [["KA 01 AB 2210", "AC Sleeper", "36 seats", "AC · Wi-Fi · Charging", "Active"], ["KA 05 MN 8834", "Volvo Multi-Axle", "42 seats", "AC · Wi-Fi", "Active"], ["KA 03 KL 1042", "Non-AC Seater", "48 seats", "Charging", "Inactive"]] },
  "operator-routes": { eyebrow: "Network", title: "Manage routes", desc: "Create and maintain routes operated by your fleet.", button: "Add route", columns: ["Source", "Destination", "Intermediate stops", "Status"], rows: [["Bengaluru", "Chennai", "Krishnagiri · Vellore", "Active"], ["Bengaluru", "Hyderabad", "Kurnool", "Active"], ["Mysuru", "Chennai", "Bengaluru", "Active"]] },
  "operator-schedules": { eyebrow: "Operations", title: "Schedules & fares", desc: "Plan trips and set fares for future journeys.", button: "Add schedule", columns: ["Bus", "Route", "Departure", "Arrival", "Operating days", "Fare"], rows: [["KA 01 AB 2210", "Bengaluru → Chennai", "07:30", "13:15", "Daily", "₹980"], ["KA 05 MN 8834", "Bengaluru → Hyderabad", "21:00", "06:30", "Mon · Wed · Fri", "₹1,250"], ["KA 03 KL 1042", "Mysuru → Chennai", "20:30", "05:45", "Tue · Thu · Sat", "₹1,080"]] },
  "operator-bookings": { eyebrow: "Reservations", title: "Bookings", desc: "View confirmed reservations for your buses only.", columns: ["Booking ID", "Traveller", "Bus", "Journey", "Seats", "Status"], rows: [["BG-826401", "Maya Kapoor", "KA 01 AB 2210", "28 Jun 2025", "A3, A4", "Confirmed"], ["BG-826389", "Rohan Das", "KA 05 MN 8834", "28 Jun 2025", "B2", "Confirmed"], ["BG-826372", "Sara Ali", "KA 01 AB 2210", "29 Jun 2025", "C1", "Pending"]] },
  "operator-passengers": { eyebrow: "Boarding", title: "Passenger list", desc: "Passenger details for Bengaluru → Chennai · 28 Jun.", button: "Print passenger list", columns: ["Passenger", "Seat", "Booking ID", "Contact", "Status"], rows: [["Maya Kapoor", "A3", "BG-826401", "+91 98••• 43210", "Confirmed"], ["Aarav Kapoor", "A4", "BG-826401", "+91 98••• 43210", "Confirmed"], ["Rohan Das", "B2", "BG-826389", "+91 97••• 22118", "Confirmed"]] },
  "operator-trips": { eyebrow: "Trip changes", title: "Cancel or reschedule trips", desc: "Review affected bookings before changing a scheduled trip.", button: "Submit request", columns: ["Trip", "Journey date", "Bookings affected", "Action", "Status"], rows: [["BG 201 · BLR → MAA", "28 Jun 2025", "24 bookings", "Reschedule", "Pending"], ["BG 118 · HYD → BLR", "30 Jun 2025", "18 bookings", "Cancel", "Approved"]] },
  "operator-issues": { eyebrow: "Support", title: "Issues & complaints", desc: "Report operational issues and track admin resolutions.", button: "Report an issue", columns: ["Issue ID", "Title", "Submitted", "Status", "Admin resolution"], rows: [["IS-1042", "Schedule sync delay", "24 Jun 2025", "Open", "Under review"], ["IS-1018", "Duplicate seat block", "18 Jun 2025", "Resolved", "Seat inventory corrected"], ["IS-0984", "Passenger manifest", "03 Jun 2025", "Closed", "Export restored"]] },
  "admin-travellers": { eyebrow: "Accounts", title: "Traveller accounts", desc: "Search, review and manage traveller access.", columns: ["Traveller", "Email", "Mobile", "Registered", "Status"], rows: [["Maya Kapoor", "maya@example.com", "+91 98765 43210", "12 Mar 2024", "Active"], ["Rohan Das", "rohan@example.com", "+91 97410 22118", "08 Apr 2024", "Active"], ["Sara Ali", "sara@example.com", "+91 99162 90881", "21 May 2024", "Deactivated"]] },
  "admin-operators": { eyebrow: "Partners", title: "Bus operator management", desc: "Review applications and manage operator verification.", columns: ["Company", "Owner", "Email", "Registered", "Verification"], rows: [["BlueLine Express", "Arun Mehta", "arun@blueline.in", "14 Feb 2024", "Verified"], ["Skyway Coaches", "N. Ramesh", "hello@skyway.in", "24 Jun 2025", "Pending"], ["WestRide", "Tanya Shah", "ops@westride.in", "10 Jan 2024", "Suspended"]] },
  "admin-buses": { eyebrow: "Monitoring", title: "Registered buses", desc: "Read-only overview of vehicles across all operators.", columns: ["Bus number", "Type", "Capacity", "Operator", "Amenities"], rows: [["KA 01 AB 2210", "AC Sleeper", "36 seats", "BlueLine Express", "AC · Wi-Fi"], ["MH 12 KL 4432", "Volvo Multi-Axle", "42 seats", "WestRide", "AC · Charging"], ["TS 09 MN 2201", "AC Seater", "44 seats", "CityLink", "AC · Wi-Fi"]] },
  "admin-routes": { eyebrow: "Monitoring", title: "Routes & schedules", desc: "Read-only network, timetable and fare monitoring.", columns: ["Route", "Bus", "Operator", "Departure", "Operating days", "Fare"], rows: [["Bengaluru → Chennai", "KA 01 AB 2210", "BlueLine Express", "07:30", "Daily", "₹980"], ["Mumbai → Pune", "MH 12 KL 4432", "WestRide", "08:15", "Daily", "₹550"], ["Hyderabad → Bengaluru", "TS 09 MN 2201", "CityLink", "21:00", "Mon · Wed · Fri", "₹1,250"]] },
  "admin-bookings": { eyebrow: "Monitoring", title: "All bookings", desc: "Search and monitor reservations across the platform.", columns: ["Booking ID", "Traveller", "Operator", "Route", "Journey", "Fare", "Status"], rows: [["BG-826401", "Maya Kapoor", "BlueLine", "BLR → MAA", "28 Jun", "₹1,960", "Confirmed"], ["BG-826389", "Rohan Das", "CityLink", "HYD → BLR", "28 Jun", "₹1,250", "Confirmed"], ["BG-826372", "Sara Ali", "WestRide", "BOM → PNQ", "29 Jun", "₹550", "Pending"]] },
  "admin-issues": { eyebrow: "Exceptions", title: "Booking issues", desc: "Resolve exceptional system-level booking problems.", columns: ["Booking ID", "Traveller", "Issue type", "Description", "Status"], rows: [["BG-824118", "A. Singh", "Duplicate booking", "Same seat reserved twice", "Open"], ["BG-821972", "J. Mathew", "Technical error", "Confirmation not generated", "In progress"], ["BG-819410", "P. Shah", "Inventory mismatch", "Seat state not synced", "Resolved"]] },
  "admin-complaints": { eyebrow: "Support", title: "Complaints management", desc: "Review, resolve and close user complaints.", columns: ["Complaint ID", "Submitted by", "Role", "Title", "Date", "Status"], rows: [["CP-2041", "Maya Kapoor", "Traveller", "Boarding point unclear", "24 Jun", "Open"], ["CP-2038", "BlueLine", "Operator", "Schedule mismatch", "23 Jun", "In progress"], ["CP-2022", "Rohan Das", "Traveller", "Bus amenities", "18 Jun", "Resolved"]] },
};

function PanelPage({ role, page }: { role: "operator" | "admin"; page: string }) {
  if (page === "dashboard") return <Dashboard role={role} />;
  if (page === "layout" || page === "trip") return <SeatWorkspace mode={page} />;
  if (page === "reports") return <Reports role={role} />;
  if (page === "profile") return <OperatorProfile />;

  const key = `${role}-${page}`;
  const config = panelConfigs[key] || panelConfigs[role === "operator" ? "operator-buses" : "admin-bookings"];
  return (
    <>
      <div className="dash-welcome"><div><span className="eyebrow">{config.eyebrow}</span><h1>{config.title}</h1><p>{config.desc}</p></div>{config.button && <Button icon={config.button.includes("Print") ? <Printer size={17} /> : undefined}>{config.button}</Button>}</div>
      <div className="toolbar"><div className="table-search"><Search size={17} /><input placeholder={`Search ${config.title.toLowerCase()}...`} /></div><Button variant="secondary" icon={<Filter size={17} />}>Filters</Button><SelectField value="All statuses" /></div>
      {page === "trips" && <div className="notice"><Bell /><div><b>Traveller notifications</b><p>All affected travellers will be notified when a trip change is confirmed. No refund rules are applied here.</p></div></div>}
      <section className="panel"><DataTable columns={config.columns} rows={config.rows} /></section>
      <div className="pagination"><span>Showing 1–3 of 24</span><div><Button variant="secondary">Previous</Button><Button variant="secondary">Next</Button></div></div>
    </>
  );
}

function SeatWorkspace({ mode }: { mode: string }) {
  const [selected, setSelected] = useState<string[]>(["A3", "A4"]);
  const toggle = (seat: string) => setSelected((seats) => seats.includes(seat) ? seats.filter((item) => item !== seat) : [...seats, seat]);
  const layout = mode === "layout";
  return (
    <>
      <div className="dash-welcome"><div><span className="eyebrow">{layout ? "Fleet setup" : "Live trip"}</span><h1>{layout ? "Configure seat layout" : "Trip management"}</h1><p>{layout ? "Create a reusable layout for each bus." : "Review availability and block seats for maintenance or staff."}</p></div><Button>{layout ? "Save layout" : "Save changes"}</Button></div>
      <div className="seat-layout operator-seat">
        <section className="panel"><div className="form-grid three"><SelectField label="Select bus" value="KA 01 AB 2210" /><Field label={layout ? "Number of rows" : "Journey date"} placeholder="" value={layout ? "6" : "28 Jun 2025"} /><SelectField label={layout ? "Seat type" : "Route"} value={layout ? "Sleeper" : "Bengaluru → Chennai"} /></div><SeatMap selected={selected} onToggle={toggle} operator /></section>
        <aside className="summary-card"><h3>{layout ? "Layout summary" : "Seat statistics"}</h3><InfoRows rows={layout ? [["Rows", "6"], ["Columns", "4"], ["Total capacity", "24 seats"]] : [["Available", "18"], ["Booked", "5"], ["Blocked", "1"]]} /><hr /><p className="muted">Selected: {selected.join(", ")}</p><Button variant="secondary">{layout ? "Preview layout" : "Block selected"}</Button></aside>
      </div>
    </>
  );
}

function Reports({ role }: { role: "operator" | "admin" }) {
  const system = role === "admin";
  return (
    <>
      <div className="dash-welcome"><div><span className="eyebrow">Analytics</span><h1>{system ? "System reports" : "Business reports"}</h1><p>{system ? "Platform-wide trends and network performance." : "Performance for BlueLine Express only."}</p></div><Button icon={<Download size={17} />}>Generate report</Button></div>
      <div className="stats"><StatCard label="Total bookings" value={system ? "84,291" : "1,284"} trend="+11.6%" icon={Ticket} /><StatCard label="Cancelled" value={system ? "2,104" : "42"} trend="2.5% rate" icon={X} /><StatCard label={system ? "Operators" : "Revenue"} value={system ? "186" : "₹8.42L"} trend="+8.7%" icon={TrendingUp} /><StatCard label="Occupancy" value="78%" trend="+4.2%" icon={Users} /></div>
      <div className="dash-grid"><section className="panel chart-panel"><div className="panel-head"><div><h3>Monthly bookings</h3><p>Completed reservations over time</p></div></div><Chart /></section><section className="panel chart-panel"><div className="panel-head"><div><h3>{system ? "Operator activity" : "Route occupancy"}</h3><p>Top-performing segments</p></div></div><Chart bars={[70, 44, 82, 55, 66, 48, 74]} /></section></div>
    </>
  );
}

function OperatorProfile() {
  return (
    <>
      <div className="dash-welcome"><div><span className="eyebrow">Company account</span><h1>Operator profile</h1><p>Manage company, permit and account information.</p></div><Badge tone="green">Verified</Badge></div>
      <section className="panel form-card"><div className="form-grid two"><Field label="Owner name" placeholder="" value="Arun Mehta" /><Field label="Company name" placeholder="" value="BlueLine Express" /><Field label="Email" placeholder="" value="arun@blueline.in" /><Field label="Mobile number" placeholder="" value="+91 98450 11882" /><Field label="Business / permit details" placeholder="" value="KA-TRANS-2024-0188" /></div><div className="card-actions"><Button>Save changes</Button><Button variant="ghost">Log out</Button></div></section>
    </>
  );
}

export function Workspace({
  role,
  page,
  setPage,
  exit,
}: {
  role: "operator" | "admin";
  page: string;
  setPage: (page: string) => void;
  exit: () => void;
}) {
  const nav = role === "operator" ? operatorNav : adminNav;
  return (
    <div className="workspace">
      <aside className="sidebar">
        <Logo light />
        <div className="workspace-label">{role === "operator" ? "OPERATOR PORTAL" : "ADMIN CONSOLE"}</div>
        <nav>{nav.map(([id, label], i) => <button key={id} className={page === id ? "active" : ""} onClick={() => setPage(id)}>{i === 0 ? <LayoutDashboard /> : i === 1 ? <CircleUserRound /> : i % 3 === 0 ? <Ticket /> : <Bus />}{label}</button>)}</nav>
        <button className="sidebar-exit" onClick={exit}><ArrowLeft /> Back to traveller site</button>
      </aside>
      <div className="workspace-main">
        <header className="topbar"><div className="mobile-brand"><Logo /></div><div className="top-search"><Search /><input placeholder="Search anything..." /></div><div className="top-actions"><button><Bell /></button><div className="top-profile"><span>{role === "operator" ? "AM" : "SA"}</span><div><b>{role === "operator" ? "Arun Mehta" : "System Admin"}</b><small>{role === "operator" ? "BlueLine Express" : "Administrator"}</small></div><ChevronDown /></div></div></header>
        <main className="workspace-content"><PanelPage role={role} page={page} /></main>
      </div>
    </div>
  );
}
