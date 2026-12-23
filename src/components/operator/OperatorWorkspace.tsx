import { useEffect, useState } from "react";
import { Bell, Filter, Printer, Search } from "lucide-react";
import { busgoApi } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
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
    rows: [],
  },
  routes: {
    eyebrow: "Network",
    title: "Manage routes",
    desc: "Create and maintain routes operated by your fleet.",
    button: "Add route",
    columns: ["Source", "Destination", "Intermediate stops", "Status"],
    rows: [],
  },
  schedules: {
    eyebrow: "Operations",
    title: "Schedules & fares",
    desc: "Plan trips and set fares for future journeys.",
    button: "Add schedule",
    columns: ["Bus", "Route", "Departure", "Arrival", "Operating days", "Fare"],
    rows: [],
  },
  bookings: {
    eyebrow: "Reservations",
    title: "Bookings",
    desc: "View confirmed reservations for your buses only.",
    columns: ["Booking ID", "Traveller", "Bus", "Journey", "Seats", "Status"],
    rows: [],
  },
  passengers: {
    eyebrow: "Boarding",
    title: "Passenger list",
    desc: "Passenger details across your scheduled trips.",
    button: "Print passenger list",
    columns: ["Passenger", "Seat", "Booking ID", "Route", "Status"],
    rows: [],
  },
  trips: {
    eyebrow: "Trip changes",
    title: "Cancel or reschedule trips",
    desc: "Review affected bookings before changing a scheduled trip.",
    button: "Submit request",
    columns: ["Bus", "Route", "Departure", "Operating days", "Status"],
    rows: [],
  },
  issues: {
    eyebrow: "Support",
    title: "Issues & complaints",
    desc: "Report operational issues and track admin resolutions.",
    button: "Report an issue",
    columns: ["Issue ID", "Title", "Submitted", "Status", "Admin resolution"],
    rows: [],
  },
};

function OperatorPageContent({ page }: { page: string }) {
  const [liveRows, setLiveRows] = useState<string[][]>([]);

  useEffect(() => {
    setLiveRows([]);
    if (page === "buses") {
      busgoApi.operatorBuses().then((list) =>
        setLiveRows(list.map((b) => [b.busNumber, b.busType, `${b.capacity} seats`, b.amenities || "-", b.active ? "Active" : "Inactive"]))
      ).catch(() => {});
    } else if (page === "routes") {
      busgoApi.operatorRoutes().then((list) =>
        setLiveRows(list.map((r) => [r.source, r.destination, r.intermediateStops || "-", r.active ? "Active" : "Inactive"]))
      ).catch(() => {});
    } else if (page === "schedules" || page === "trips") {
      busgoApi.operatorSchedules().then((list) =>
        setLiveRows(
          page === "schedules"
            ? list.map((s) => [s.busNumber, s.routeLabel, s.departureTime, s.arrivalTime, s.operatingDays || "Daily", `₹${s.fare}`])
            : list.map((s) => [s.busNumber, s.routeLabel, s.departureTime, s.operatingDays || "Daily", s.active ? "Active" : "Cancelled"])
        )
      ).catch(() => {});
    } else if (page === "bookings") {
      busgoApi.operatorBookings().then((list) =>
        setLiveRows(list.map((b) => [b.bookingCode, b.travellerName, b.busNumber, b.journeyDate, b.seatNumbers, b.status]))
      ).catch(() => {});
    } else if (page === "passengers") {
      busgoApi.operatorBookings().then((list) =>
        setLiveRows(
          list.flatMap((b) =>
            b.passengers.map((p) => [p.fullName, p.seatNumber, b.bookingCode, b.route, b.status])
          )
        )
      ).catch(() => {});
    } else if (page === "issues") {
      busgoApi.myComplaints().then((list) =>
        setLiveRows(list.map((c) => [c.complaintCode, c.title, c.createdAt.slice(0, 10), c.status, c.adminResolution || "Under review"]))
      ).catch(() => {});
    }
  }, [page]);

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
            <p>All affected travellers will be notified when a trip change is confirmed.</p>
          </div>
        </div>
      )}
      <section className="panel">
        <DataTable columns={config.columns} rows={liveRows} />
      </section>
      <div className="pagination">
        <span>Showing {liveRows.length} records</span>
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
  const { user, logout } = useBusGo();
  const initials = (user?.fullName || "AM")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <WorkspaceShell
      portalLabel="OPERATOR PORTAL"
      navItems={operatorNav}
      page={page}
      setPage={setPage}
      exit={() => {
        logout();
        exit();
      }}
      userInitials={initials}
      userName={user?.fullName || "Operator"}
      userRoleLabel="Bus Operator"
    >
      <OperatorPageContent page={page} />
    </WorkspaceShell>
  );
}
