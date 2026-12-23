import { Bell, Filter, Printer, Search } from "lucide-react";
import { operatorNav } from "../../data";
import { Button, DataTable, SelectField, WorkspaceShell, type WorkspacePanelConfig } from "../shared";
import { OperatorDashboard } from "./OperatorDashboard";
import { OperatorProfile } from "./OperatorProfile";
import { OperatorReports } from "./OperatorReports";
import { OperatorSeatWorkspace } from "./OperatorSeatWorkspace";

const operatorPanelConfigs: Record<string, WorkspacePanelConfig> = {
  buses: {
    eyebrow: "Fleet",
    title: "Manage my buses",
    desc: "Add, update and configure your registered fleet.",
    button: "Add new bus",
    columns: ["Bus number", "Bus type", "Capacity", "Amenities", "Status"],
    rows: [
      ["KA 01 AB 2210", "AC Sleeper", "36 seats", "AC · Wi-Fi · Charging", "Active"],
      ["KA 05 MN 8834", "Volvo Multi-Axle", "42 seats", "AC · Wi-Fi", "Active"],
      ["KA 03 KL 1042", "Non-AC Seater", "48 seats", "Charging", "Inactive"],
    ],
  },
  routes: {
    eyebrow: "Network",
    title: "Manage routes",
    desc: "Create and maintain routes operated by your fleet.",
    button: "Add route",
    columns: ["Source", "Destination", "Intermediate stops", "Status"],
    rows: [
      ["Bengaluru", "Chennai", "Krishnagiri · Vellore", "Active"],
      ["Bengaluru", "Hyderabad", "Kurnool", "Active"],
      ["Mysuru", "Chennai", "Bengaluru", "Active"],
    ],
  },
  schedules: {
    eyebrow: "Operations",
    title: "Schedules & fares",
    desc: "Plan trips and set fares for future journeys.",
    button: "Add schedule",
    columns: ["Bus", "Route", "Departure", "Arrival", "Operating days", "Fare"],
    rows: [
      ["KA 01 AB 2210", "Bengaluru → Chennai", "07:30", "13:15", "Daily", "₹980"],
      ["KA 05 MN 8834", "Bengaluru → Hyderabad", "21:00", "06:30", "Mon · Wed · Fri", "₹1,250"],
      ["KA 03 KL 1042", "Mysuru → Chennai", "20:30", "05:45", "Tue · Thu · Sat", "₹1,080"],
    ],
  },
  bookings: {
    eyebrow: "Reservations",
    title: "Bookings",
    desc: "View confirmed reservations for your buses only.",
    columns: ["Booking ID", "Traveller", "Bus", "Journey", "Seats", "Status"],
    rows: [
      ["BG-826401", "Maya Kapoor", "KA 01 AB 2210", "28 Jun 2025", "A3, A4", "Confirmed"],
      ["BG-826389", "Rohan Das", "KA 05 MN 8834", "28 Jun 2025", "B2", "Confirmed"],
      ["BG-826372", "Sara Ali", "KA 01 AB 2210", "29 Jun 2025", "C1", "Pending"],
    ],
  },
  passengers: {
    eyebrow: "Boarding",
    title: "Passenger list",
    desc: "Passenger details for Bengaluru → Chennai · 28 Jun.",
    button: "Print passenger list",
    columns: ["Passenger", "Seat", "Booking ID", "Contact", "Status"],
    rows: [
      ["Maya Kapoor", "A3", "BG-826401", "+91 98••• 43210", "Confirmed"],
      ["Aarav Kapoor", "A4", "BG-826401", "+91 98••• 43210", "Confirmed"],
      ["Rohan Das", "B2", "BG-826389", "+91 97••• 22118", "Confirmed"],
    ],
  },
  trips: {
    eyebrow: "Trip changes",
    title: "Cancel or reschedule trips",
    desc: "Review affected bookings before changing a scheduled trip.",
    button: "Submit request",
    columns: ["Trip", "Journey date", "Bookings affected", "Action", "Status"],
    rows: [
      ["BG 201 · BLR → MAA", "28 Jun 2025", "24 bookings", "Reschedule", "Pending"],
      ["BG 118 · HYD → BLR", "30 Jun 2025", "18 bookings", "Cancel", "Approved"],
    ],
  },
  issues: {
    eyebrow: "Support",
    title: "Issues & complaints",
    desc: "Report operational issues and track admin resolutions.",
    button: "Report an issue",
    columns: ["Issue ID", "Title", "Submitted", "Status", "Admin resolution"],
    rows: [
      ["IS-1042", "Schedule sync delay", "24 Jun 2025", "Open", "Under review"],
      ["IS-1018", "Duplicate seat block", "18 Jun 2025", "Resolved", "Seat inventory corrected"],
      ["IS-0984", "Passenger manifest", "03 Jun 2025", "Closed", "Export restored"],
    ],
  },
};

function OperatorPageContent({ page }: { page: string }) {
  if (page === "dashboard") return <OperatorDashboard />;
  if (page === "layout" || page === "trip") return <OperatorSeatWorkspace mode={page} />;
  if (page === "reports") return <OperatorReports />;
  if (page === "profile") return <OperatorProfile />;

  const config = operatorPanelConfigs[page] || operatorPanelConfigs.buses;

  return (
    <>
      <div className="dash-welcome">
        <div>
          <span className="eyebrow">{config.eyebrow}</span>
          <h1>{config.title}</h1>
          <p>{config.desc}</p>
        </div>
        {config.button && (
          <Button icon={config.button.includes("Print") ? <Printer size={17} /> : undefined}>{config.button}</Button>
        )}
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
      {page === "trips" && (
        <div className="notice">
          <Bell />
          <div>
            <b>Traveller notifications</b>
            <p>All affected travellers will be notified when a trip change is confirmed. No refund rules are applied here.</p>
          </div>
        </div>
      )}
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

export function OperatorWorkspace({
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
      portalLabel="OPERATOR PORTAL"
      navItems={operatorNav}
      page={page}
      setPage={setPage}
      exit={exit}
      userInitials="AM"
      userName="Arun Mehta"
      userRoleLabel="BlueLine Express"
    >
      <OperatorPageContent page={page} />
    </WorkspaceShell>
  );
}
