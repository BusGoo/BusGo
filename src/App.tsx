import { useMemo, useState } from "react";
import {
  AlertCircle,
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
  Eye,
  Filter,
  LayoutDashboard,
  LockKeyhole,
  MapPin,
  Menu,
  MoreHorizontal,
  Printer,
  Search,
  Settings2,
  ShieldCheck,
  Star,
  Ticket,
  TrendingUp,
  Users,
  Wifi,
  X,
} from "lucide-react";
import heroImage from "./assets/busgo-hero.png";

type Role = "traveller" | "operator" | "admin";
type Page = string;

const busResults = [
  { operator: "BlueLine Express", number: "BG 201", type: "AC Sleeper", depart: "07:30", arrive: "13:15", duration: "5h 45m", seats: 18, fare: 980 },
  { operator: "CityLink Travels", number: "CL 118", type: "AC Seater", depart: "09:15", arrive: "14:30", duration: "5h 15m", seats: 11, fare: 760 },
  { operator: "Greenway Coaches", number: "GW 042", type: "Volvo Multi-Axle", depart: "22:00", arrive: "03:45", duration: "5h 45m", seats: 7, fare: 1150 },
];

const bookings = [
  { id: "BG-826401", route: "Bengaluru → Chennai", operator: "BlueLine Express", date: "28 Jun 2025", seats: "A3, A4", fare: "₹1,960", status: "Confirmed" },
  { id: "BG-794203", route: "Hyderabad → Bengaluru", operator: "CityLink Travels", date: "12 May 2025", seats: "B7", fare: "₹820", status: "Completed" },
  { id: "BG-761150", route: "Pune → Mumbai", operator: "WestRide", date: "04 Apr 2025", seats: "C2", fare: "₹550", status: "Cancelled" },
];

const operatorNav = [
  ["dashboard", "Dashboard"], ["profile", "My Profile"], ["buses", "Manage Buses"], ["layout", "Seat Layout"],
  ["routes", "Manage Routes"], ["schedules", "Schedules & Fares"], ["trip", "Seat Availability"],
  ["bookings", "Bookings"], ["passengers", "Passenger Lists"], ["trips", "Cancel / Reschedule"],
  ["issues", "Issues & Complaints"], ["reports", "Reports"],
];

const adminNav = [
  ["dashboard", "Dashboard"], ["travellers", "Manage Travellers"], ["operators", "Manage Operators"],
  ["buses", "Registered Buses"], ["routes", "Routes & Schedules"], ["bookings", "Booking Monitor"],
  ["issues", "Booking Issues"], ["complaints", "Complaints"], ["reports", "System Reports"],
];

function Button({ children, onClick, variant = "primary", icon, disabled = false, className = "" }: {
  children: React.ReactNode; onClick?: () => void; variant?: "primary" | "secondary" | "ghost" | "danger";
  icon?: React.ReactNode; disabled?: boolean; className?: string;
}) {
  return <button className={`btn btn-${variant} ${className}`} onClick={onClick} disabled={disabled}>{icon}{children}</button>;
}

function Badge({ children, tone = "blue" }: { children: React.ReactNode; tone?: "blue" | "green" | "orange" | "red" | "gray" }) {
  return <span className={`badge badge-${tone}`}><span className="badge-dot" />{children}</span>;
}

function Field({ label, placeholder, type = "text", icon, value }: { label?: string; placeholder: string; type?: string; icon?: React.ReactNode; value?: string }) {
  return <label className="field">{label && <span>{label}</span>}<span className="input-wrap">{icon}<input type={type} placeholder={placeholder} defaultValue={value} /></span></label>;
}

function SelectField({ label, value, options }: { label?: string; value: string; options?: string[] }) {
  return <label className="field">{label && <span>{label}</span>}<span className="input-wrap"><select defaultValue={value}>{(options || [value]).map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={16} /></span></label>;
}

function Logo({ light = false }: { light?: boolean }) {
  return <div className={`logo ${light ? "logo-light" : ""}`}><span><Bus size={22} /></span>BusGo</div>;
}

function TravellerHeader({ page, navigate, openRole }: { page: Page; navigate: (p: Page) => void; openRole: () => void }) {
  const [menu, setMenu] = useState(false);
  return <header className="site-header"><Logo /><nav className={menu ? "nav-open" : ""}>
    <button className={page === "home" ? "active" : ""} onClick={() => navigate("home")}>Home</button>
    <button className={page === "bookings" ? "active" : ""} onClick={() => navigate("bookings")}>My Bookings</button>
    <button onClick={() => navigate("profile")}>My Profile</button>
  </nav><div className="header-actions"><button className="role-link" onClick={openRole}>Operator / Admin</button><Button variant="secondary" onClick={() => navigate("login")}>Log in</Button><Button onClick={() => navigate("register")}>Create account</Button></div>
  <button className="mobile-menu" onClick={() => setMenu(!menu)}><Menu /></button></header>;
}

function SearchBar({ onSearch, compact = false }: { onSearch: () => void; compact?: boolean }) {
  return <div className={`search-panel ${compact ? "search-compact" : ""}`}>
    <Field label="From" placeholder="Bengaluru" icon={<MapPin size={18} />} value="Bengaluru" />
    <button className="swap">↔</button>
    <Field label="To" placeholder="Chennai" icon={<MapPin size={18} />} value="Chennai" />
    <Field label="Journey date" placeholder="28 Jun 2025" icon={<CalendarDays size={18} />} value="28 Jun 2025" />
    <Button onClick={onSearch} icon={<Search size={18} />}>Search buses</Button>
  </div>;
}

function Home({ navigate }: { navigate: (p: Page) => void }) {
  return <main>
    <section className="hero">
      <img src={heroImage} alt="A modern blue coach travelling on an open highway" />
      <div className="hero-overlay" />
      <div className="hero-content"><Badge>India’s smarter way to travel</Badge><h1>Your journey<br />starts here.</h1>
        <p>Compare trusted operators, choose your perfect seat, and book in minutes.</p>
        <div className="trust"><span className="avatars">MK&nbsp; AS&nbsp; JR</span><span><b>4.9</b> from 12,000+ happy travellers</span></div>
      </div>
      <div className="hero-search"><SearchBar onSearch={() => navigate("search")} /></div>
    </section>
    <section className="section popular"><div className="section-heading"><div><span className="eyebrow">Popular this week</span><h2>Routes people love</h2></div><Button variant="ghost">Explore all routes <ArrowRight size={17} /></Button></div>
      <div className="route-grid">{[
        ["Bengaluru", "Chennai", "5h 30m", "from ₹649"], ["Hyderabad", "Bengaluru", "8h 15m", "from ₹799"], ["Mumbai", "Pune", "3h 20m", "from ₹449"],
      ].map(([from, to, time, price], i) => <article className="route-card" key={from}><div className={`route-art route-${i}`}><Bus /></div><div><h3>{from} <ArrowRight size={16} /> {to}</h3><p><Clock3 size={15} /> {time}</p></div><strong>{price}</strong></article>)}</div>
    </section>
    <section className="why"><div><span className="eyebrow">Travel with confidence</span><h2>Everything you need.<br />Nothing you don’t.</h2><p>From verified operators to flexible seat selection, every detail is designed to make intercity travel feel effortless.</p></div>
      <div className="benefit-grid">{[[ShieldCheck, "Verified operators", "Every partner is reviewed for a safer journey."], [Ticket, "Easy online booking", "A clear, quick booking flow with no surprises."], [Star, "Comfort, your way", "Compare amenities and choose the right seat."]].map(([Icon, title, text]: any) => <article key={title}><span><Icon /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <footer><Logo light /><p>Move better. Travel happier.</p><div>Help Centre&nbsp;&nbsp; · &nbsp;&nbsp;Terms&nbsp;&nbsp; · &nbsp;&nbsp;Privacy</div><small>© 2025 BusGo. Sample data for demonstration.</small></footer>
  </main>;
}

function SearchResults({ navigate }: { navigate: (p: Page) => void }) {
  return <div className="page-shell"><button className="back" onClick={() => navigate("home")}><ArrowLeft size={17} /> Back to home</button><SearchBar compact onSearch={() => {}} />
    <div className="content-head"><div><span className="eyebrow">Bengaluru → Chennai · 28 Jun</span><h1>Available buses</h1><p>32 buses found for your journey</p></div><Button variant="secondary" icon={<Settings2 size={17} />}>Modify search</Button></div>
    <div className="results-layout"><aside className="filters"><h3><Filter size={18} /> Filters</h3><FilterGroup title="Bus type" items={["AC Sleeper", "AC Seater", "Volvo Multi-Axle", "Non-AC Seater"]} /><FilterGroup title="Departure" items={["Before 08:00", "08:00 – 14:00", "14:00 – 20:00", "After 20:00"]} /></aside>
      <div className="result-list"><div className="sort-row"><span>Showing best matches</span><SelectField value="Sort: Recommended" options={["Sort: Recommended", "Fare: Low to high", "Departure: Earliest"]} /></div>
        {busResults.map((bus, i) => <article className="bus-card" key={bus.number}><div className="bus-brand"><span><Bus /></span><div><h3>{bus.operator}</h3><p>{bus.number} · {bus.type}</p></div></div>
          <div className="timing"><strong>{bus.depart}</strong><span><i />{bus.duration}<i /></span><strong>{bus.arrive}</strong><small>Bengaluru</small><small>Chennai</small></div>
          <div className="amenities"><span><Wifi size={15} /> Wi-Fi</span><span>AC</span><span>Charging</span></div>
          <div className="fare"><small>{bus.seats} seats available</small><strong>₹{bus.fare.toLocaleString()}</strong><span>per seat</span><Button onClick={() => navigate("seats")}>{i === 0 ? "View seats" : "Select seats"}</Button></div>
        </article>)}
      </div></div>
  </div>;
}

function FilterGroup({ title, items }: { title: string; items: string[] }) {
  return <div className="filter-group"><h4>{title}</h4>{items.map((item, i) => <label key={item}><input type="checkbox" defaultChecked={i === 0} /><span>{item}</span><small>{18 - i * 3}</small></label>)}</div>;
}

function SeatMap({ selected, onToggle, operator = false }: { selected: string[]; onToggle: (s: string) => void; operator?: boolean }) {
  const seats = Array.from({ length: 24 }, (_, i) => `${String.fromCharCode(65 + Math.floor(i / 4))}${(i % 4) + 1}`);
  const booked = ["A1", "B3", "C2", "E4"]; const blocked = ["D1"];
  return <div className="coach"><div className="coach-front"><span>Front of bus</span><span className="wheel">◯</span></div><div className="seat-grid">
    {seats.map((seat, i) => { const state = booked.includes(seat) ? "booked" : blocked.includes(seat) ? "blocked" : selected.includes(seat) ? "selected" : "available";
      return <button key={seat} className={`seat ${state} ${i % 4 === 2 ? "aisle" : ""}`} disabled={!operator && state !== "available" && state !== "selected"} onClick={() => state !== "booked" && onToggle(seat)}><span />{seat}</button>;
    })}</div></div>;
}

function Seats({ navigate }: { navigate: (p: Page) => void }) {
  const [selected, setSelected] = useState(["A3", "A4"]);
  const toggle = (seat: string) => setSelected((s) => s.includes(seat) ? s.filter((v) => v !== seat) : [...s, seat]);
  return <div className="page-shell narrow"><button className="back" onClick={() => navigate("search")}><ArrowLeft size={17} /> Available buses</button>
    <div className="content-head"><div><span className="eyebrow">BlueLine Express · BG 201</span><h1>Choose your seats</h1><p>Bengaluru → Chennai · Sat, 28 Jun · 07:30</p></div><Badge tone="green">18 seats available</Badge></div>
    <div className="seat-layout"><div className="seat-panel"><div className="legend"><span><i className="available" />Available</span><span><i className="selected" />Selected</span><span><i className="booked" />Booked</span><span><i className="blocked" />Blocked</span></div><SeatMap selected={selected} onToggle={toggle} /></div>
      <aside className="summary-card"><h3>Your journey</h3><div className="journey-line"><b>07:30</b><i /><b>13:15</b></div><div className="between"><span>Bengaluru</span><span>Chennai</span></div><hr /><dl><div><dt>Selected seats</dt><dd>{selected.join(", ") || "None"}</dd></div><div><dt>Fare per seat</dt><dd>₹980</dd></div><div className="total"><dt>Total fare</dt><dd>₹{(selected.length * 980).toLocaleString()}</dd></div></dl><Button onClick={() => navigate("passengers")} disabled={!selected.length}>Continue <ArrowRight size={17} /></Button><small>Booked and blocked seats cannot be selected.</small></aside>
    </div>
  </div>;
}

function Passengers({ navigate }: { navigate: (p: Page) => void }) {
  return <div className="page-shell narrow"><button className="back" onClick={() => navigate("seats")}><ArrowLeft size={17} /> Seat selection</button><div className="content-head"><div><span className="eyebrow">Almost there</span><h1>Enter passenger details</h1><p>Please enter details as shown on a valid ID.</p></div></div>
    <div className="form-layout"><div>{["A3", "A4"].map((seat, i) => <section className="form-card" key={seat}><div className="form-title"><span>{i + 1}</span><div><h3>Passenger {i + 1}</h3><p>Seat {seat} · AC Sleeper</p></div></div><div className="form-grid"><Field label="Full name" placeholder="Enter passenger name" /><Field label="Age" placeholder="Age" type="number" /><SelectField label="Gender" value="Select gender" options={["Select gender", "Female", "Male", "Prefer not to say"]} /></div></section>)}</div>
      <aside className="summary-card sticky"><h3>Booking summary</h3><p className="summary-route"><b>Bengaluru</b><ArrowRight size={16} /><b>Chennai</b></p><dl><div><dt>Date</dt><dd>28 Jun 2025</dd></div><div><dt>Bus</dt><dd>BG 201</dd></div><div><dt>Seats</dt><dd>A3, A4</dd></div><div className="total"><dt>Total</dt><dd>₹1,960</dd></div></dl><div className="payment-note"><LockKeyhole size={18} /><span><b>Payment step</b> will be available here when configured.</span></div><Button onClick={() => navigate("confirmation")}>Proceed to booking</Button></aside>
    </div>
  </div>;
}

function Confirmation({ navigate }: { navigate: (p: Page) => void }) {
  return <div className="confirmation"><div className="success-mark"><Check /></div><span className="eyebrow">Reservation complete</span><h1>Booking successful!</h1><p>Your seats are confirmed. We’ve sent the journey details to your email.</p>
    <div className="ticket-card"><div className="ticket-top"><Logo /><Badge tone="green">Confirmed</Badge></div><div className="ticket-route"><div><small>FROM</small><h2>Bengaluru</h2><p>07:30 · 28 Jun 2025</p></div><ArrowRight /><div><small>TO</small><h2>Chennai</h2><p>13:15 · 28 Jun 2025</p></div></div><div className="ticket-details"><div><small>PASSENGERS</small><b>Maya Kapoor + 1</b></div><div><small>SEATS</small><b>A3, A4</b></div><div><small>BUS</small><b>BlueLine · BG 201</b></div><div><small>BOOKING ID</small><b>BG-826401</b></div></div><div className="ticket-bottom"><div className="qr">▦</div><div><small>BOARDING NOTE</small><p>Please arrive 20 minutes before departure.</p></div><strong>₹1,960</strong></div></div>
    <div className="button-row"><Button variant="secondary" onClick={() => navigate("bookings")}>My bookings</Button><Button icon={<Download size={17} />}>Download ticket</Button></div>
  </div>;
}

function MyBookings({ navigate }: { navigate: (p: Page) => void }) {
  const [tab, setTab] = useState("All");
  return <div className="page-shell narrow"><div className="content-head"><div><span className="eyebrow">Your journeys</span><h1>My bookings</h1><p>Manage upcoming trips and revisit past journeys.</p></div><Button onClick={() => navigate("home")}>Book a new trip</Button></div>
    <div className="tabs">{["All", "Upcoming", "Completed", "Cancelled"].map((t) => <button className={tab === t ? "active" : ""} onClick={() => setTab(t)} key={t}>{t}</button>)}</div>
    <div className="booking-list">{bookings.filter((b) => tab === "All" || b.status === tab.replace("Upcoming", "Confirmed")).map((b) => <article className="booking-card" key={b.id}><div className="booking-icon"><Ticket /></div><div className="booking-main"><small>{b.id}</small><h3>{b.route}</h3><p>{b.operator} · {b.date} · Seats {b.seats}</p></div><div><Badge tone={b.status === "Confirmed" ? "green" : b.status === "Cancelled" ? "red" : "blue"}>{b.status}</Badge><strong>{b.fare}</strong></div><Button variant="secondary" onClick={() => navigate("booking-detail")}>View details</Button></article>)}</div>
  </div>;
}

function BookingDetail({ navigate }: { navigate: (p: Page) => void }) {
  const [modal, setModal] = useState(false);
  return <div className="page-shell narrow"><button className="back" onClick={() => navigate("bookings")}><ArrowLeft size={17} /> My bookings</button><div className="content-head"><div><span className="eyebrow">Booking BG-826401</span><h1>Booking details</h1></div><Badge tone="green">Confirmed</Badge></div>
    <div className="details-grid"><section className="form-card"><h3>Journey details</h3><div className="detail-route"><b>07:30<br /><small>Bengaluru</small></b><span><Bus /><i /></span><b>13:15<br /><small>Chennai</small></b></div><InfoRows rows={[["Journey date", "28 Jun 2025"], ["Bus", "BlueLine Express · BG 201"], ["Bus type", "AC Sleeper"], ["Seats", "A3, A4"]]} /></section><section className="form-card"><h3>Passenger details</h3><InfoRows rows={[["Maya Kapoor", "Age 28 · Seat A3"], ["Aarav Kapoor", "Age 31 · Seat A4"], ["Total fare", "₹1,960"]]} /><div className="card-actions"><Button variant="secondary" icon={<Download size={17} />}>Ticket</Button><Button variant="danger" onClick={() => setModal(true)}>Cancel booking</Button></div></section></div>
    {modal && <Modal title="Cancel this booking?" text="Are you sure you want to cancel this booking? This action cannot be undone. The applicable policy will be shown before confirmation." close={() => setModal(false)}><Button variant="secondary" onClick={() => setModal(false)}>Keep booking</Button><Button variant="danger" onClick={() => setModal(false)}>Yes, cancel booking</Button></Modal>}
  </div>;
}

function Auth({ type, navigate }: { type: "login" | "register"; navigate: (p: Page) => void }) {
  const register = type === "register";
  return <div className="auth-page"><div className="auth-aside"><Logo light /><div><Badge>Trusted by 12,000+ travellers</Badge><h1>Travel farther.<br />Plan smarter.</h1><p>One account for every route, every seat, every journey.</p></div><small>Safe booking · Verified operators · Real-time seats</small></div>
    <div className="auth-form"><button className="back" onClick={() => navigate("home")}><ArrowLeft size={17} /> Back home</button><div><span className="eyebrow">{register ? "Join BusGo" : "Welcome back"}</span><h1>{register ? "Create your account" : "Log in to BusGo"}</h1><p>{register ? "Start booking better journeys today." : "Continue to your bookings and saved trips."}</p></div>
      <div className="auth-fields">{register && <Field label="Full name" placeholder="Your full name" />}<Field label={register ? "Email address" : "Email or username"} placeholder="maya@example.com" type="email" />{register && <Field label="Mobile number" placeholder="+91 98765 43210" />}<Field label="Password" placeholder="At least 8 characters" type="password" />{register && <Field label="Confirm password" placeholder="Re-enter password" type="password" />}</div>
      {!register && <button className="forgot">Forgot password?</button>}<Button className="full" onClick={() => navigate(register ? "login" : "profile")}>{register ? "Create account" : "Log in"} <ArrowRight size={17} /></Button><p className="auth-switch">{register ? "Already have an account?" : "New to BusGo?"} <button onClick={() => navigate(register ? "login" : "register")}>{register ? "Log in" : "Create account"}</button></p>
    </div>
  </div>;
}

function Profile() {
  return <div className="page-shell narrow"><div className="content-head"><div><span className="eyebrow">Account</span><h1>My profile</h1><p>Manage your contact details and account security.</p></div><Badge tone="green">Active account</Badge></div><div className="profile-grid"><aside className="profile-card"><div className="avatar-lg">MK</div><h2>Maya Kapoor</h2><p>Traveller since March 2024</p><div><b>14</b><span>Trips booked</span></div></aside><section className="form-card"><div className="section-heading"><h3>Personal information</h3><Button variant="secondary">Edit profile</Button></div><div className="form-grid two"><Field label="Full name" placeholder="" value="Maya Kapoor" /><Field label="Email" placeholder="" value="maya@example.com" /><Field label="Mobile number" placeholder="" value="+91 98765 43210" /></div><hr /><h3>Change password</h3><div className="form-grid two"><Field label="Current password" placeholder="••••••••" type="password" /><Field label="New password" placeholder="Minimum 8 characters" type="password" /></div><div className="card-actions"><Button>Save changes</Button><Button variant="ghost">Log out</Button></div></section></div></div>;
}

function Modal({ title, text, close, children }: { title: string; text: string; close: () => void; children: React.ReactNode }) {
  return <div className="modal-backdrop"><div className="modal"><button className="modal-close" onClick={close}><X /></button><span className="modal-icon"><AlertCircle /></span><h2>{title}</h2><p>{text}</p><div className="button-row">{children}</div></div></div>;
}

function InfoRows({ rows }: { rows: string[][] }) {
  return <dl className="info-rows">{rows.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>;
}

function RoleChooser({ choose, close }: { choose: (r: Role) => void; close: () => void }) {
  return <div className="modal-backdrop"><div className="modal role-modal"><button className="modal-close" onClick={close}><X /></button><span className="eyebrow">Switch workspace</span><h2>How are you using BusGo?</h2><p>Choose a role to explore its complete experience.</p><div className="role-options"><button onClick={() => choose("operator")}><span><Bus /></span><b>Bus Operator</b><small>Manage buses, trips and reports</small><ArrowRight /></button><button onClick={() => choose("admin")}><span><ShieldCheck /></span><b>Platform Admin</b><small>Monitor and manage the network</small><ArrowRight /></button></div></div></div>;
}

function PortalAuth({ role, enter, exit }: { role: "operator" | "admin"; enter: () => void; exit: () => void }) {
  const [mode, setMode] = useState<"login" | "register" | "pending">("login");
  const operator = role === "operator";
  if (mode === "pending") return <div className="portal-auth"><div className="portal-brand"><Logo light /><button onClick={exit}><ArrowLeft /> Traveller site</button></div><div className="pending-card"><span className="pending-icon"><Clock3 /></span><Badge tone="orange">Verification pending</Badge><h1>We’re reviewing your account</h1><p>Your operator registration has been received. An Admin must verify and activate your account before you can log in.</p><InfoRows rows={[["Company", "BlueLine Express"], ["Application ID", "OP-2025-1842"], ["Status", "Pending verification"]]} /><Button variant="secondary" onClick={() => setMode("login")}>Back to operator login</Button></div></div>;
  const register = operator && mode === "register";
  return <div className="portal-auth"><div className="portal-brand"><Logo light /><button onClick={exit}><ArrowLeft /> Traveller site</button></div><div className="portal-auth-grid"><section><Badge>{operator ? "BUSGO FOR OPERATORS" : "SECURE ADMIN ACCESS"}</Badge><h1>{register ? "Grow your bus business with BusGo." : operator ? "Keep your fleet moving." : "Run the network with confidence."}</h1><p>{register ? "Register your company, complete verification, and reach more travellers." : operator ? "Trips, passengers, schedules and revenue—all in one place." : "Monitor operators, bookings and platform operations from one secure console."}</p><div className="portal-points"><span><Check /> Real-time operational insights</span><span><Check /> Role-based secure access</span><span><Check /> Clear issue and complaint tracking</span></div></section>
    <div className="auth-form portal-form"><span className="eyebrow">{register ? "Operator registration" : operator ? "Operator portal" : "Admin console"}</span><h2>{register ? "Register as an operator" : operator ? "Welcome back" : "Admin login"}</h2><p>{register ? "Your application will be reviewed by an Admin." : "Enter your credentials to continue."}</p><div className="auth-fields">{register && <><Field label="Owner name" placeholder="Full legal name" /><Field label="Company / travels name" placeholder="Registered company name" /></>}<Field label={operator ? "Email address" : "Admin email / username"} placeholder={operator ? "operator@company.com" : "admin@busgo.com"} type="email" />{register && <><Field label="Mobile number" placeholder="+91 98765 43210" /><Field label="Business / permit details" placeholder="Permit or registration reference" /></>}<Field label="Password" placeholder="Enter password" type="password" />{register && <Field label="Confirm password" placeholder="Re-enter password" type="password" />}</div><div className="account-message"><ShieldCheck /><span>{operator ? "Only verified and active operators can log in. Pending, suspended or deactivated accounts are restricted." : "This portal is restricted to authorized BusGo administrators."}</span></div><Button className="full" onClick={() => register ? setMode("pending") : enter()}>{register ? "Register as operator" : operator ? "Log in to dashboard" : "Login as Admin"} <ArrowRight size={17} /></Button>{operator && <p className="auth-switch">{register ? "Already registered?" : "New operator?"} <button onClick={() => setMode(register ? "login" : "register")}>{register ? "Log in" : "Register company"}</button></p>}</div>
  </div></div>;
}

function StatCard({ label, value, trend, icon: Icon }: { label: string; value: string; trend?: string; icon: any }) {
  return <article className="stat-card"><div><span>{label}</span><strong>{value}</strong>{trend && <small><TrendingUp size={14} /> {trend}</small>}</div><i><Icon /></i></article>;
}

function DataTable({ columns, rows, actions = true }: { columns: string[]; rows: string[][]; actions?: boolean }) {
  return <div className="table-wrap"><table><thead><tr>{columns.map((c) => <th key={c}>{c}</th>)}{actions && <th>Actions</th>}</tr></thead><tbody>{rows.map((row, i) => <tr key={i}>{row.map((v, j) => <td key={j}>{j === row.length - 1 && ["Active", "Confirmed", "Pending", "Open", "Verified", "Resolved"].some((s) => v.includes(s)) ? <Badge tone={v.includes("Pending") || v.includes("Open") ? "orange" : "green"}>{v}</Badge> : v}</td>)}{actions && <td><button className="icon-btn"><MoreHorizontal /></button></td>}</tr>)}</tbody></table></div>;
}

function Chart({ bars = [38, 55, 44, 72, 60, 84, 70] }: { bars?: number[] }) {
  return <div className="chart">{bars.map((v, i) => <div key={i}><span style={{ height: `${v}%` }} /><small>{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"][i]}</small></div>)}</div>;
}

function Dashboard({ role }: { role: "operator" | "admin" }) {
  const operator = role === "operator";
  return <><div className="dash-welcome"><div><Badge tone={operator ? "green" : "blue"}>{operator ? "Verified operator" : "Live platform"}</Badge><h1>{operator ? "Good morning, BlueLine." : "Admin Dashboard"}</h1><p>{operator ? "Here’s what’s happening across your fleet today." : "A complete view of BusGo’s network performance."}</p></div><Button icon={<Download size={17} />}>Generate report</Button></div>
    <div className="stats">{(operator ? [["Total buses", "18", "2 this month", Bus], ["Upcoming trips", "42", "Next 7 days", CalendarDays], ["Total bookings", "1,284", "+12.4%", Ticket], ["Revenue", "₹8.42L", "+8.7%", TrendingUp]] : [["Travellers", "24,860", "+9.2%", Users], ["Bus operators", "186", "14 pending", Bus], ["Registered buses", "1,042", "+22 this month", Bus], ["Total bookings", "84,291", "+11.6%", Ticket]]).map(([l, v, t, icon]: any) => <StatCard key={l} label={l} value={v} trend={t} icon={icon} />)}</div>
    <div className="dash-grid"><section className="panel chart-panel"><div className="panel-head"><div><h3>{operator ? "Revenue overview" : "Platform activity"}</h3><p>{operator ? "Monthly earnings across all routes" : "Bookings across the last seven months"}</p></div><SelectField value="Last 7 months" /></div><Chart /></section><section className="panel"><div className="panel-head"><div><h3>{operator ? "Seat occupancy" : "Operator status"}</h3><p>Live distribution</p></div></div><div className="donut"><div><strong>{operator ? "78%" : "86%"}</strong><span>{operator ? "occupied" : "verified"}</span></div></div><div className="legend-list"><span><i className="blue" />Active <b>{operator ? "624" : "160"}</b></span><span><i className="pale" />Remaining <b>{operator ? "176" : "26"}</b></span></div></section></div>
    <section className="panel"><div className="panel-head"><div><h3>{operator ? "Recent bookings" : "Recent platform activity"}</h3><p>Latest updates requiring your attention</p></div><Button variant="ghost">View all <ArrowRight size={16} /></Button></div><DataTable columns={operator ? ["Booking ID", "Traveller", "Route", "Date", "Status"] : ["Activity", "User", "Date", "Status"]} rows={operator ? [["BG-826401", "Maya Kapoor", "Bengaluru → Chennai", "28 Jun", "Confirmed"], ["BG-826389", "Rohan Das", "Chennai → Kochi", "28 Jun", "Confirmed"], ["BG-826372", "Sara Ali", "Mumbai → Pune", "29 Jun", "Pending"]] : [["New operator registration", "Skyway Coaches", "Today, 10:24", "Pending"], ["Booking completed", "Maya Kapoor", "Today, 09:18", "Confirmed"], ["Complaint resolved", "WestRide", "Yesterday", "Resolved"]]} /></section>
  </>;
}

function PanelPage({ role, page }: { role: "operator" | "admin"; page: string }) {
  const key = `${role}-${page}`;
  if (page === "dashboard") return <Dashboard role={role} />;
  const configs: Record<string, { eyebrow: string; title: string; desc: string; button?: string; columns: string[]; rows: string[][] }> = {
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
  if (page === "layout" || page === "trip") return <SeatWorkspace mode={page} />;
  if (page === "reports") return <Reports role={role} />;
  if (page === "profile") return <OperatorProfile />;
  const c = configs[key] || configs[role === "operator" ? "operator-buses" : "admin-bookings"];
  return <><div className="dash-welcome"><div><span className="eyebrow">{c.eyebrow}</span><h1>{c.title}</h1><p>{c.desc}</p></div>{c.button && <Button icon={c.button.includes("Print") ? <Printer size={17} /> : undefined}>{c.button}</Button>}</div>
    <div className="toolbar"><div className="table-search"><Search size={17} /><input placeholder={`Search ${c.title.toLowerCase()}...`} /></div><Button variant="secondary" icon={<Filter size={17} />}>Filters</Button><SelectField value="All statuses" /></div>
    {(page === "trips") && <div className="notice"><Bell /><div><b>Traveller notifications</b><p>All affected travellers will be notified when a trip change is confirmed. No refund rules are applied here.</p></div></div>}
    <section className="panel"><DataTable columns={c.columns} rows={c.rows} /></section><div className="pagination"><span>Showing 1–3 of 24</span><div><Button variant="secondary">Previous</Button><Button variant="secondary">Next</Button></div></div></>;
}

function SeatWorkspace({ mode }: { mode: string }) {
  const [selected, setSelected] = useState<string[]>(["A3", "A4"]);
  const toggle = (s: string) => setSelected((v) => v.includes(s) ? v.filter((x) => x !== s) : [...v, s]);
  const layout = mode === "layout";
  return <><div className="dash-welcome"><div><span className="eyebrow">{layout ? "Fleet setup" : "Live trip"}</span><h1>{layout ? "Configure seat layout" : "Trip management"}</h1><p>{layout ? "Create a reusable layout for each bus." : "Review availability and block seats for maintenance or staff."}</p></div><Button>{layout ? "Save layout" : "Save changes"}</Button></div>
    <div className="seat-layout operator-seat"><section className="panel"><div className="form-grid three"><SelectField label="Select bus" value="KA 01 AB 2210" /><Field label={layout ? "Number of rows" : "Journey date"} placeholder="" value={layout ? "6" : "28 Jun 2025"} /><SelectField label={layout ? "Seat type" : "Route"} value={layout ? "Sleeper" : "Bengaluru → Chennai"} /></div><SeatMap selected={selected} onToggle={toggle} operator /></section><aside className="summary-card"><h3>{layout ? "Layout summary" : "Seat statistics"}</h3><InfoRows rows={layout ? [["Rows", "6"], ["Columns", "4"], ["Total capacity", "24 seats"]] : [["Available", "18"], ["Booked", "5"], ["Blocked", "1"]]} /><hr /><p className="muted">Selected: {selected.join(", ")}</p><Button variant="secondary">{layout ? "Preview layout" : "Block selected"}</Button></aside></div></>;
}

function Reports({ role }: { role: string }) {
  const system = role === "admin";
  return <><div className="dash-welcome"><div><span className="eyebrow">Analytics</span><h1>{system ? "System reports" : "Business reports"}</h1><p>{system ? "Platform-wide trends and network performance." : "Performance for BlueLine Express only."}</p></div><Button icon={<Download size={17} />}>Generate report</Button></div><div className="stats"><StatCard label="Total bookings" value={system ? "84,291" : "1,284"} trend="+11.6%" icon={Ticket} /><StatCard label="Cancelled" value={system ? "2,104" : "42"} trend="2.5% rate" icon={X} /><StatCard label={system ? "Operators" : "Revenue"} value={system ? "186" : "₹8.42L"} trend="+8.7%" icon={TrendingUp} /><StatCard label="Occupancy" value="78%" trend="+4.2%" icon={Users} /></div><div className="dash-grid"><section className="panel chart-panel"><div className="panel-head"><div><h3>Monthly bookings</h3><p>Completed reservations over time</p></div></div><Chart /></section><section className="panel chart-panel"><div className="panel-head"><div><h3>{system ? "Operator activity" : "Route occupancy"}</h3><p>Top-performing segments</p></div></div><Chart bars={[70, 44, 82, 55, 66, 48, 74]} /></section></div></>;
}

function OperatorProfile() {
  return <><div className="dash-welcome"><div><span className="eyebrow">Company account</span><h1>Operator profile</h1><p>Manage company, permit and account information.</p></div><Badge tone="green">Verified</Badge></div><section className="panel form-card"><div className="form-grid two"><Field label="Owner name" placeholder="" value="Arun Mehta" /><Field label="Company name" placeholder="" value="BlueLine Express" /><Field label="Email" placeholder="" value="arun@blueline.in" /><Field label="Mobile number" placeholder="" value="+91 98450 11882" /><Field label="Business / permit details" placeholder="" value="KA-TRANS-2024-0188" /></div><div className="card-actions"><Button>Save changes</Button><Button variant="ghost">Log out</Button></div></section></>;
}

function Workspace({ role, page, setPage, exit }: { role: "operator" | "admin"; page: string; setPage: (p: string) => void; exit: () => void }) {
  const nav = role === "operator" ? operatorNav : adminNav;
  return <div className="workspace"><aside className="sidebar"><Logo light /><div className="workspace-label">{role === "operator" ? "OPERATOR PORTAL" : "ADMIN CONSOLE"}</div><nav>{nav.map(([id, label], i) => <button key={id} className={page === id ? "active" : ""} onClick={() => setPage(id)}>{i === 0 ? <LayoutDashboard /> : i === 1 ? <CircleUserRound /> : i % 3 === 0 ? <Ticket /> : <Bus />}{label}</button>)}</nav><button className="sidebar-exit" onClick={exit}><ArrowLeft /> Back to traveller site</button></aside>
    <div className="workspace-main"><header className="topbar"><div className="mobile-brand"><Logo /></div><div className="top-search"><Search /><input placeholder="Search anything..." /></div><div className="top-actions"><button><Bell /></button><div className="top-profile"><span>{role === "operator" ? "AM" : "SA"}</span><div><b>{role === "operator" ? "Arun Mehta" : "System Admin"}</b><small>{role === "operator" ? "BlueLine Express" : "Administrator"}</small></div><ChevronDown /></div></div></header><main className="workspace-content"><PanelPage role={role} page={page} /></main></div>
  </div>;
}

export default function App() {
  const [role, setRole] = useState<Role>("traveller");
  const [page, setPage] = useState<Page>("home");
  const [roleChooser, setRoleChooser] = useState(false);
  const navigate = (p: Page) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const chooseRole = (r: Role) => { setRole(r); setPage("login"); setRoleChooser(false); };

  const travellerPage = useMemo(() => {
    if (page === "home") return <Home navigate={navigate} />;
    if (page === "search") return <SearchResults navigate={navigate} />;
    if (page === "seats") return <Seats navigate={navigate} />;
    if (page === "passengers") return <Passengers navigate={navigate} />;
    if (page === "confirmation") return <Confirmation navigate={navigate} />;
    if (page === "bookings") return <MyBookings navigate={navigate} />;
    if (page === "booking-detail") return <BookingDetail navigate={navigate} />;
    if (page === "login" || page === "register") return <Auth type={page as "login" | "register"} navigate={navigate} />;
    return <Profile />;
  }, [page]);

  if (role !== "traveller" && page === "login") return <PortalAuth role={role} enter={() => setPage("dashboard")} exit={() => { setRole("traveller"); setPage("home"); }} />;
  if (role !== "traveller") return <Workspace role={role} page={page} setPage={navigate} exit={() => { setRole("traveller"); setPage("home"); }} />;
  const auth = page === "login" || page === "register";
  return <div className="app">{!auth && <TravellerHeader page={page} navigate={navigate} openRole={() => setRoleChooser(true)} />}{travellerPage}{roleChooser && <RoleChooser close={() => setRoleChooser(false)} choose={chooseRole} />}</div>;
}
