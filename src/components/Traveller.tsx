import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Download,
  Filter,
  LockKeyhole,
  MapPin,
  Menu,
  Search,
  Settings2,
  ShieldCheck,
  Star,
  Ticket,
  Wifi,
  X,
  Bus,
  Clock3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import heroImage from "../assets/busgo-hero.png";
import { bookings, busResults, type Page } from "../data";
import { Badge, Button, Field, InfoRows, Logo, Modal, SelectField } from "./ui";

type Navigate = (page: Page) => void;

export function TravellerHeader({
  page,
  navigate,
  openRole,
}: {
  page: Page;
  navigate: Navigate;
  openRole: () => void;
}) {
  const [menu, setMenu] = useState(false);
  return (
    <header className="site-header">
      <Logo />
      <nav className={menu ? "nav-open" : ""}>
        <button className={page === "home" ? "active" : ""} onClick={() => navigate("home")}>Home</button>
        <button className={page === "bookings" ? "active" : ""} onClick={() => navigate("bookings")}>My Bookings</button>
        <button onClick={() => navigate("profile")}>My Profile</button>
      </nav>
      <div className="header-actions">
        <button className="role-link" onClick={openRole}>Operator / Admin</button>
        <Button variant="secondary" onClick={() => navigate("login")}>Log in</Button>
        <Button onClick={() => navigate("register")}>Create account</Button>
      </div>
      <button className="mobile-menu" onClick={() => setMenu(!menu)}><Menu /></button>
    </header>
  );
}

export function SearchBar({ onSearch, compact = false }: { onSearch: () => void; compact?: boolean }) {
  return (
    <div className={`search-panel ${compact ? "search-compact" : ""}`}>
      <Field label="From" placeholder="Bengaluru" icon={<MapPin size={18} />} value="Bengaluru" />
      <button className="swap">↔</button>
      <Field label="To" placeholder="Chennai" icon={<MapPin size={18} />} value="Chennai" />
      <Field label="Journey date" placeholder="28 Jun 2025" icon={<CalendarDays size={18} />} value="28 Jun 2025" />
      <Button onClick={onSearch} icon={<Search size={18} />}>Search buses</Button>
    </div>
  );
}

export function Home({ navigate }: { navigate: Navigate }) {
  const benefits: [LucideIcon, string, string][] = [
    [ShieldCheck, "Verified operators", "Every partner is reviewed for a safer journey."],
    [Ticket, "Easy online booking", "A clear, quick booking flow with no surprises."],
    [Star, "Comfort, your way", "Compare amenities and choose the right seat."],
  ];
  return (
    <main>
      <section className="hero">
        <img src={heroImage} alt="A modern blue coach travelling on an open highway" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <Badge>India’s smarter way to travel</Badge>
          <h1>Your journey<br />starts here.</h1>
          <p>Compare trusted operators, choose your perfect seat, and book in minutes.</p>
          <div className="trust"><span className="avatars">MK&nbsp; AS&nbsp; JR</span><span><b>4.9</b> from 12,000+ happy travellers</span></div>
        </div>
        <div className="hero-search"><SearchBar onSearch={() => navigate("search")} /></div>
      </section>
      <section className="section popular">
        <div className="section-heading">
          <div><span className="eyebrow">Popular this week</span><h2>Routes people love</h2></div>
          <Button variant="ghost">Explore all routes <ArrowRight size={17} /></Button>
        </div>
        <div className="route-grid">
          {[
            ["Bengaluru", "Chennai", "5h 30m", "from ₹649"],
            ["Hyderabad", "Bengaluru", "8h 15m", "from ₹799"],
            ["Mumbai", "Pune", "3h 20m", "from ₹449"],
          ].map(([from, to, time, price], i) => (
            <article className="route-card" key={from}>
              <div className={`route-art route-${i}`}><Bus /></div>
              <div><h3>{from} <ArrowRight size={16} /> {to}</h3><p><Clock3 size={15} /> {time}</p></div>
              <strong>{price}</strong>
            </article>
          ))}
        </div>
      </section>
      <section className="why">
        <div><span className="eyebrow">Travel with confidence</span><h2>Everything you need.<br />Nothing you don’t.</h2><p>From verified operators to flexible seat selection, every detail is designed to make intercity travel feel effortless.</p></div>
        <div className="benefit-grid">
          {benefits.map(([Icon, title, text]) => (
            <article key={title}><span><Icon /></span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </section>
      <footer><Logo light /><p>Move better. Travel happier.</p><div>Help Centre&nbsp;&nbsp; · &nbsp;&nbsp;Terms&nbsp;&nbsp; · &nbsp;&nbsp;Privacy</div><small>© 2025 BusGo. Sample data for demonstration.</small></footer>
    </main>
  );
}

export function SearchResults({ navigate }: { navigate: Navigate }) {
  return (
    <div className="page-shell">
      <button className="back" onClick={() => navigate("home")}><ArrowLeft size={17} /> Back to home</button>
      <SearchBar compact onSearch={() => {}} />
      <div className="content-head">
        <div><span className="eyebrow">Bengaluru → Chennai · 28 Jun</span><h1>Available buses</h1><p>32 buses found for your journey</p></div>
        <Button variant="secondary" icon={<Settings2 size={17} />}>Modify search</Button>
      </div>
      <div className="results-layout">
        <aside className="filters">
          <h3><Filter size={18} /> Filters</h3>
          <FilterGroup title="Bus type" items={["AC Sleeper", "AC Seater", "Volvo Multi-Axle", "Non-AC Seater"]} />
          <FilterGroup title="Departure" items={["Before 08:00", "08:00 – 14:00", "14:00 – 20:00", "After 20:00"]} />
        </aside>
        <div className="result-list">
          <div className="sort-row"><span>Showing best matches</span><SelectField value="Sort: Recommended" options={["Sort: Recommended", "Fare: Low to high", "Departure: Earliest"]} /></div>
          {busResults.map((bus, i) => (
            <article className="bus-card" key={bus.number}>
              <div className="bus-brand"><span><Bus /></span><div><h3>{bus.operator}</h3><p>{bus.number} · {bus.type}</p></div></div>
              <div className="timing"><strong>{bus.depart}</strong><span><i />{bus.duration}<i /></span><strong>{bus.arrive}</strong><small>Bengaluru</small><small>Chennai</small></div>
              <div className="amenities"><span><Wifi size={15} /> Wi-Fi</span><span>AC</span><span>Charging</span></div>
              <div className="fare"><small>{bus.seats} seats available</small><strong>₹{bus.fare.toLocaleString()}</strong><span>per seat</span><Button onClick={() => navigate("seats")}>{i === 0 ? "View seats" : "Select seats"}</Button></div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="filter-group">
      <h4>{title}</h4>
      {items.map((item, i) => (
        <label key={item}><input type="checkbox" defaultChecked={i === 0} /><span>{item}</span><small>{18 - i * 3}</small></label>
      ))}
    </div>
  );
}

export function SeatMap({
  selected,
  onToggle,
  operator = false,
}: {
  selected: string[];
  onToggle: (seat: string) => void;
  operator?: boolean;
}) {
  const seats = Array.from({ length: 24 }, (_, i) => `${String.fromCharCode(65 + Math.floor(i / 4))}${(i % 4) + 1}`);
  const booked = ["A1", "B3", "C2", "E4"];
  const blocked = ["D1"];
  return (
    <div className="coach">
      <div className="coach-front"><span>Front of bus</span><span className="wheel">◯</span></div>
      <div className="seat-grid">
        {seats.map((seat, i) => {
          const state = booked.includes(seat) ? "booked" : blocked.includes(seat) ? "blocked" : selected.includes(seat) ? "selected" : "available";
          return (
            <button
              key={seat}
              className={`seat ${state} ${i % 4 === 2 ? "aisle" : ""}`}
              disabled={!operator && state !== "available" && state !== "selected"}
              onClick={() => state !== "booked" && onToggle(seat)}
            ><span />{seat}</button>
          );
        })}
      </div>
    </div>
  );
}

export function Seats({ navigate }: { navigate: Navigate }) {
  const [selected, setSelected] = useState(["A3", "A4"]);
  const toggle = (seat: string) =>
    setSelected((seats) => seats.includes(seat) ? seats.filter((item) => item !== seat) : [...seats, seat]);
  return (
    <div className="page-shell narrow">
      <button className="back" onClick={() => navigate("search")}><ArrowLeft size={17} /> Available buses</button>
      <div className="content-head">
        <div><span className="eyebrow">BlueLine Express · BG 201</span><h1>Choose your seats</h1><p>Bengaluru → Chennai · Sat, 28 Jun · 07:30</p></div>
        <Badge tone="green">18 seats available</Badge>
      </div>
      <div className="seat-layout">
        <div className="seat-panel">
          <div className="legend"><span><i className="available" />Available</span><span><i className="selected" />Selected</span><span><i className="booked" />Booked</span><span><i className="blocked" />Blocked</span></div>
          <SeatMap selected={selected} onToggle={toggle} />
        </div>
        <aside className="summary-card">
          <h3>Your journey</h3><div className="journey-line"><b>07:30</b><i /><b>13:15</b></div><div className="between"><span>Bengaluru</span><span>Chennai</span></div><hr />
          <dl>
            <div><dt>Selected seats</dt><dd>{selected.join(", ") || "None"}</dd></div>
            <div><dt>Fare per seat</dt><dd>₹980</dd></div>
            <div className="total"><dt>Total fare</dt><dd>₹{(selected.length * 980).toLocaleString()}</dd></div>
          </dl>
          <Button onClick={() => navigate("passengers")} disabled={!selected.length}>Continue <ArrowRight size={17} /></Button>
          <small>Booked and blocked seats cannot be selected.</small>
        </aside>
      </div>
    </div>
  );
}

export function Passengers({ navigate }: { navigate: Navigate }) {
  return (
    <div className="page-shell narrow">
      <button className="back" onClick={() => navigate("seats")}><ArrowLeft size={17} /> Seat selection</button>
      <div className="content-head"><div><span className="eyebrow">Almost there</span><h1>Enter passenger details</h1><p>Please enter details as shown on a valid ID.</p></div></div>
      <div className="form-layout">
        <div>
          {["A3", "A4"].map((seat, i) => (
            <section className="form-card" key={seat}>
              <div className="form-title"><span>{i + 1}</span><div><h3>Passenger {i + 1}</h3><p>Seat {seat} · AC Sleeper</p></div></div>
              <div className="form-grid"><Field label="Full name" placeholder="Enter passenger name" /><Field label="Age" placeholder="Age" type="number" /><SelectField label="Gender" value="Select gender" options={["Select gender", "Female", "Male", "Prefer not to say"]} /></div>
            </section>
          ))}
        </div>
        <aside className="summary-card sticky">
          <h3>Booking summary</h3>
          <p className="summary-route"><b>Bengaluru</b><ArrowRight size={16} /><b>Chennai</b></p>
          <dl><div><dt>Date</dt><dd>28 Jun 2025</dd></div><div><dt>Bus</dt><dd>BG 201</dd></div><div><dt>Seats</dt><dd>A3, A4</dd></div><div className="total"><dt>Total</dt><dd>₹1,960</dd></div></dl>
          <div className="payment-note"><LockKeyhole size={18} /><span><b>Payment step</b> will be available here when configured.</span></div>
          <Button onClick={() => navigate("confirmation")}>Proceed to booking</Button>
        </aside>
      </div>
    </div>
  );
}

export function Confirmation({ navigate }: { navigate: Navigate }) {
  return (
    <div className="confirmation">
      <div className="success-mark"><Check /></div>
      <span className="eyebrow">Reservation complete</span><h1>Booking successful!</h1>
      <p>Your seats are confirmed. We’ve sent the journey details to your email.</p>
      <div className="ticket-card">
        <div className="ticket-top"><Logo /><Badge tone="green">Confirmed</Badge></div>
        <div className="ticket-route"><div><small>FROM</small><h2>Bengaluru</h2><p>07:30 · 28 Jun 2025</p></div><ArrowRight /><div><small>TO</small><h2>Chennai</h2><p>13:15 · 28 Jun 2025</p></div></div>
        <div className="ticket-details"><div><small>PASSENGERS</small><b>Maya Kapoor + 1</b></div><div><small>SEATS</small><b>A3, A4</b></div><div><small>BUS</small><b>BlueLine · BG 201</b></div><div><small>BOOKING ID</small><b>BG-826401</b></div></div>
        <div className="ticket-bottom"><div className="qr">▦</div><div><small>BOARDING NOTE</small><p>Please arrive 20 minutes before departure.</p></div><strong>₹1,960</strong></div>
      </div>
      <div className="button-row"><Button variant="secondary" onClick={() => navigate("bookings")}>My bookings</Button><Button icon={<Download size={17} />}>Download ticket</Button></div>
    </div>
  );
}

export function MyBookings({ navigate }: { navigate: Navigate }) {
  const [tab, setTab] = useState("All");
  return (
    <div className="page-shell narrow">
      <div className="content-head"><div><span className="eyebrow">Your journeys</span><h1>My bookings</h1><p>Manage upcoming trips and revisit past journeys.</p></div><Button onClick={() => navigate("home")}>Book a new trip</Button></div>
      <div className="tabs">{["All", "Upcoming", "Completed", "Cancelled"].map((item) => <button className={tab === item ? "active" : ""} onClick={() => setTab(item)} key={item}>{item}</button>)}</div>
      <div className="booking-list">
        {bookings.filter((booking) => tab === "All" || booking.status === tab.replace("Upcoming", "Confirmed")).map((booking) => (
          <article className="booking-card" key={booking.id}>
            <div className="booking-icon"><Ticket /></div>
            <div className="booking-main"><small>{booking.id}</small><h3>{booking.route}</h3><p>{booking.operator} · {booking.date} · Seats {booking.seats}</p></div>
            <div><Badge tone={booking.status === "Confirmed" ? "green" : booking.status === "Cancelled" ? "red" : "blue"}>{booking.status}</Badge><strong>{booking.fare}</strong></div>
            <Button variant="secondary" onClick={() => navigate("booking-detail")}>View details</Button>
          </article>
        ))}
      </div>
    </div>
  );
}

export function BookingDetail({ navigate }: { navigate: Navigate }) {
  const [modal, setModal] = useState(false);
  return (
    <div className="page-shell narrow">
      <button className="back" onClick={() => navigate("bookings")}><ArrowLeft size={17} /> My bookings</button>
      <div className="content-head"><div><span className="eyebrow">Booking BG-826401</span><h1>Booking details</h1></div><Badge tone="green">Confirmed</Badge></div>
      <div className="details-grid">
        <section className="form-card"><h3>Journey details</h3><div className="detail-route"><b>07:30<br /><small>Bengaluru</small></b><span><Bus /><i /></span><b>13:15<br /><small>Chennai</small></b></div><InfoRows rows={[["Journey date", "28 Jun 2025"], ["Bus", "BlueLine Express · BG 201"], ["Bus type", "AC Sleeper"], ["Seats", "A3, A4"]]} /></section>
        <section className="form-card"><h3>Passenger details</h3><InfoRows rows={[["Maya Kapoor", "Age 28 · Seat A3"], ["Aarav Kapoor", "Age 31 · Seat A4"], ["Total fare", "₹1,960"]]} /><div className="card-actions"><Button variant="secondary" icon={<Download size={17} />}>Ticket</Button><Button variant="danger" onClick={() => setModal(true)}>Cancel booking</Button></div></section>
      </div>
      {modal && <Modal title="Cancel this booking?" text="Are you sure you want to cancel this booking? This action cannot be undone. The applicable policy will be shown before confirmation." close={() => setModal(false)}><Button variant="secondary" onClick={() => setModal(false)}>Keep booking</Button><Button variant="danger" onClick={() => setModal(false)}>Yes, cancel booking</Button></Modal>}
    </div>
  );
}

export function Auth({ type, navigate }: { type: "login" | "register"; navigate: Navigate }) {
  const register = type === "register";
  return (
    <div className="auth-page">
      <div className="auth-aside"><Logo light /><div><Badge>Trusted by 12,000+ travellers</Badge><h1>Travel farther.<br />Plan smarter.</h1><p>One account for every route, every seat, every journey.</p></div><small>Safe booking · Verified operators · Real-time seats</small></div>
      <div className="auth-form">
        <button className="back" onClick={() => navigate("home")}><ArrowLeft size={17} /> Back home</button>
        <div><span className="eyebrow">{register ? "Join BusGo" : "Welcome back"}</span><h1>{register ? "Create your account" : "Log in to BusGo"}</h1><p>{register ? "Start booking better journeys today." : "Continue to your bookings and saved trips."}</p></div>
        <div className="auth-fields">{register && <Field label="Full name" placeholder="Your full name" />}<Field label={register ? "Email address" : "Email or username"} placeholder="maya@example.com" type="email" />{register && <Field label="Mobile number" placeholder="+91 98765 43210" />}<Field label="Password" placeholder="At least 8 characters" type="password" />{register && <Field label="Confirm password" placeholder="Re-enter password" type="password" />}</div>
        {!register && <button className="forgot">Forgot password?</button>}
        <Button className="full" onClick={() => navigate(register ? "login" : "profile")}>{register ? "Create account" : "Log in"} <ArrowRight size={17} /></Button>
        <p className="auth-switch">{register ? "Already have an account?" : "New to BusGo?"} <button onClick={() => navigate(register ? "login" : "register")}>{register ? "Log in" : "Create account"}</button></p>
      </div>
    </div>
  );
}

export function Profile() {
  return (
    <div className="page-shell narrow">
      <div className="content-head"><div><span className="eyebrow">Account</span><h1>My profile</h1><p>Manage your contact details and account security.</p></div><Badge tone="green">Active account</Badge></div>
      <div className="profile-grid">
        <aside className="profile-card"><div className="avatar-lg">MK</div><h2>Maya Kapoor</h2><p>Traveller since March 2024</p><div><b>14</b><span>Trips booked</span></div></aside>
        <section className="form-card">
          <div className="section-heading"><h3>Personal information</h3><Button variant="secondary">Edit profile</Button></div>
          <div className="form-grid two"><Field label="Full name" placeholder="" value="Maya Kapoor" /><Field label="Email" placeholder="" value="maya@example.com" /><Field label="Mobile number" placeholder="" value="+91 98765 43210" /></div><hr /><h3>Change password</h3>
          <div className="form-grid two"><Field label="Current password" placeholder="••••••••" type="password" /><Field label="New password" placeholder="Minimum 8 characters" type="password" /></div>
          <div className="card-actions"><Button>Save changes</Button><Button variant="ghost">Log out</Button></div>
        </section>
      </div>
    </div>
  );
}

export function RoleChooser({ choose, close }: { choose: (role: "operator" | "admin") => void; close: () => void }) {
  return (
    <div className="modal-backdrop">
      <div className="modal role-modal">
        <button className="modal-close" onClick={close}><X /></button>
        <span className="eyebrow">Switch workspace</span><h2>How are you using BusGo?</h2><p>Choose a role to explore its complete experience.</p>
        <div className="role-options">
          <button onClick={() => choose("operator")}><span><Bus /></span><b>Bus Operator</b><small>Manage buses, trips and reports</small><ArrowRight /></button>
          <button onClick={() => choose("admin")}><span><ShieldCheck /></span><b>Platform Admin</b><small>Monitor and manage the network</small><ArrowRight /></button>
        </div>
      </div>
    </div>
  );
}
