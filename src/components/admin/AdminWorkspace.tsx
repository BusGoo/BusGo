import { Filter, Search } from "lucide-react";
import { adminNav } from "../../data";
import { Button, DataTable, SelectField, WorkspaceShell, type WorkspacePanelConfig } from "../shared";
import { AdminDashboard } from "./AdminDashboard";
import { AdminReports } from "./AdminReports";

const adminPanelConfigs: Record<string, WorkspacePanelConfig> = {
  travellers: {
    eyebrow: "Accounts",
    title: "Traveller accounts",
    desc: "Search, review and manage traveller access.",
    columns: ["Traveller", "Email", "Mobile", "Registered", "Status"],
    rows: [
      ["Maya Kapoor", "maya@example.com", "+91 98765 43210", "12 Mar 2024", "Active"],
      ["Rohan Das", "rohan@example.com", "+91 97410 22118", "08 Apr 2024", "Active"],
      ["Sara Ali", "sara@example.com", "+91 99162 90881", "21 May 2024", "Deactivated"],
    ],
  },
  operators: {
    eyebrow: "Partners",
    title: "Bus operator management",
    desc: "Review applications and manage operator verification.",
    columns: ["Company", "Owner", "Email", "Registered", "Verification"],
    rows: [
      ["BlueLine Express", "Arun Mehta", "arun@blueline.in", "14 Feb 2024", "Verified"],
      ["Skyway Coaches", "N. Ramesh", "hello@skyway.in", "24 Jun 2025", "Pending"],
      ["WestRide", "Tanya Shah", "ops@westride.in", "10 Jan 2024", "Suspended"],
    ],
  },
  buses: {
    eyebrow: "Monitoring",
    title: "Registered buses",
    desc: "Read-only overview of vehicles across all operators.",
    columns: ["Bus number", "Type", "Capacity", "Operator", "Amenities"],
    rows: [
      ["KA 01 AB 2210", "AC Sleeper", "36 seats", "BlueLine Express", "AC · Wi-Fi"],
      ["MH 12 KL 4432", "Volvo Multi-Axle", "42 seats", "WestRide", "AC · Charging"],
      ["TS 09 MN 2201", "AC Seater", "44 seats", "CityLink", "AC · Wi-Fi"],
    ],
  },
  routes: {
    eyebrow: "Monitoring",
    title: "Routes & schedules",
    desc: "Read-only network, timetable and fare monitoring.",
    columns: ["Route", "Bus", "Operator", "Departure", "Operating days", "Fare"],
    rows: [
      ["Bengaluru → Chennai", "KA 01 AB 2210", "BlueLine Express", "07:30", "Daily", "₹980"],
      ["Mumbai → Pune", "MH 12 KL 4432", "WestRide", "08:15", "Daily", "₹550"],
      ["Hyderabad → Bengaluru", "TS 09 MN 2201", "CityLink", "21:00", "Mon · Wed · Fri", "₹1,250"],
    ],
  },
  bookings: {
    eyebrow: "Monitoring",
    title: "All bookings",
    desc: "Search and monitor reservations across the platform.",
    columns: ["Booking ID", "Traveller", "Operator", "Route", "Journey", "Fare", "Status"],
    rows: [
      ["BG-826401", "Maya Kapoor", "BlueLine", "BLR → MAA", "28 Jun", "₹1,960", "Confirmed"],
      ["BG-826389", "Rohan Das", "CityLink", "HYD → BLR", "28 Jun", "₹1,250", "Confirmed"],
      ["BG-826372", "Sara Ali", "WestRide", "BOM → PNQ", "29 Jun", "₹550", "Pending"],
    ],
  },
  issues: {
    eyebrow: "Exceptions",
    title: "Booking issues",
    desc: "Resolve exceptional system-level booking problems.",
    columns: ["Booking ID", "Traveller", "Issue type", "Description", "Status"],
    rows: [
      ["BG-824118", "A. Singh", "Duplicate booking", "Same seat reserved twice", "Open"],
      ["BG-821972", "J. Mathew", "Technical error", "Confirmation not generated", "In progress"],
      ["BG-819410", "P. Shah", "Inventory mismatch", "Seat state not synced", "Resolved"],
    ],
  },
  complaints: {
    eyebrow: "Support",
    title: "Complaints management",
    desc: "Review, resolve and close user complaints.",
    columns: ["Complaint ID", "Submitted by", "Role", "Title", "Date", "Status"],
    rows: [
      ["CP-2041", "Maya Kapoor", "Traveller", "Boarding point unclear", "24 Jun", "Open"],
      ["CP-2038", "BlueLine", "Operator", "Schedule mismatch", "23 Jun", "In progress"],
      ["CP-2022", "Rohan Das", "Traveller", "Bus amenities", "18 Jun", "Resolved"],
    ],
  },
};

function AdminPageContent({ page }: { page: string }) {
  if (page === "dashboard") return <AdminDashboard />;
  if (page === "reports") return <AdminReports />;

  const config = adminPanelConfigs[page] || adminPanelConfigs.bookings;

  return (
    <>
      <div className="dash-welcome">
        <div>
          <span className="eyebrow">{config.eyebrow}</span>
          <h1>{config.title}</h1>
          <p>{config.desc}</p>
        </div>
      </div>
      <div className="toolbar">
        <div className="table-search">
          <Search size={17} />
          <input placeholder={`Search ${config.title.toLowerCase()}...`} />
        </div>
        <Button variant="secondary" icon={<Filter size={17} />}>
          Filters
        </Button>
        <SelectField value="All statuses" />
      </div>
      <section className="panel">
        <DataTable columns={config.columns} rows={config.rows} />
      </section>
      <div className="pagination">
        <span>Showing 1–3 of 24</span>
        <div>
          <Button variant="secondary">Previous</Button>
          <Button variant="secondary">Next</Button>
        </div>
      </div>
    </>
  );
}

export function AdminWorkspace({
  page,
  setPage,
  exit,
}: {
  page: string;
  setPage: (page: string) => void;
  exit: () => void;
}) {
  return (
    <WorkspaceShell
      portalLabel="ADMIN CONSOLE"
      navItems={adminNav}
      page={page}
      setPage={setPage}
      exit={exit}
      userInitials="SA"
      userName="System Admin"
      userRoleLabel="Administrator"
    >
      <AdminPageContent page={page} />
    </WorkspaceShell>
  );
}
