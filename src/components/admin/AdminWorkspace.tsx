import { useEffect, useState } from "react";
import { Filter, Search } from "lucide-react";
import { busgoApi } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import { adminNav } from "../../data";
import { Button, DataTable, SelectField, WorkspaceShell, type WorkspacePanelConfig } from "../shared";
import { AdminDashboard } from "./AdminDashboard";
import { AdminReports } from "./AdminReports";

const adminPanelConfigs: Record<string, WorkspacePanelConfig> = {
  travellers: {
    eyebrow: "Accounts",
    title: "Traveller accounts",
    desc: "Search, review and manage traveller access.",
    columns: ["Traveller", "Email", "Mobile", "Role", "Status"],
    rows: [],
  },
  operators: {
    eyebrow: "Partners",
    title: "Bus operator management",
    desc: "Review applications and manage operator verification.",
    columns: ["Company", "Owner", "Email", "License", "Verification"],
    rows: [],
  },
  buses: {
    eyebrow: "Monitoring",
    title: "Registered buses",
    desc: "Read-only overview of vehicles across all operators.",
    columns: ["Bus number", "Type", "Capacity", "Amenities", "Status"],
    rows: [],
  },
  routes: {
    eyebrow: "Monitoring",
    title: "Routes & schedules",
    desc: "Read-only network, timetable and fare monitoring.",
    columns: ["Route", "Bus", "Departure", "Arrival", "Operating days", "Fare"],
    rows: [],
  },
  bookings: {
    eyebrow: "Monitoring",
    title: "All bookings",
    desc: "Search and monitor reservations across the platform.",
    columns: ["Booking ID", "Traveller", "Operator", "Route", "Journey", "Fare", "Status"],
    rows: [],
  },
  issues: {
    eyebrow: "Exceptions",
    title: "Booking issues",
    desc: "Resolve exceptional system-level booking problems.",
    columns: ["Complaint ID", "Submitted by", "Booking", "Title", "Status"],
    rows: [],
  },
  complaints: {
    eyebrow: "Support",
    title: "Complaints management",
    desc: "Review, resolve and close user complaints.",
    columns: ["Complaint ID", "Submitted by", "Role", "Title", "Date", "Status"],
    rows: [],
  },
};

function AdminPageContent({ page }: { page: string }) {
  const [liveRows, setLiveRows] = useState<string[][]>([]);

  useEffect(() => {
    setLiveRows([]);
    if (page === "travellers") {
      busgoApi.adminTravellers().then((list) =>
        setLiveRows(list.map((u) => [u.fullName, u.email, u.mobile || "-", u.role, u.status]))
      ).catch(() => {});
    } else if (page === "operators") {
      busgoApi.adminOperators().then((list) =>
        setLiveRows(list.map((o) => [o.companyName, o.ownerName, o.contactEmail || "-", o.licenseNumber || "-", o.verificationStatus]))
      ).catch(() => {});
    } else if (page === "buses") {
      busgoApi.adminBuses().then((list) =>
        setLiveRows(list.map((b) => [b.busNumber, b.busType, `${b.capacity} seats`, b.amenities || "-", b.active ? "Active" : "Inactive"]))
      ).catch(() => {});
    } else if (page === "routes") {
      busgoApi.adminSchedules().then((list) =>
        setLiveRows(list.map((s) => [s.routeLabel, s.busNumber, s.departureTime, s.arrivalTime, s.operatingDays || "Daily", `₹${s.fare}`]))
      ).catch(() => {});
    } else if (page === "bookings") {
      busgoApi.adminBookings().then((list) =>
        setLiveRows(list.map((b) => [b.bookingCode, b.travellerName, b.operatorName, b.route, b.journeyDate, `₹${b.totalFare}`, b.status]))
      ).catch(() => {});
    } else if (page === "issues" || page === "complaints") {
      busgoApi.allComplaints().then((list) =>
        setLiveRows(
          page === "issues"
            ? list.map((c) => [c.complaintCode, c.submittedByName, c.bookingCode || "-", c.title, c.status])
            : list.map((c) => [c.complaintCode, c.submittedByName, c.submittedByRole, c.title, c.createdAt.slice(0, 10), c.status])
        )
      ).catch(() => {});
    }
  }, [page]);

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

export function AdminWorkspace({
  page,
  setPage,
  exit,
}: {
  page: string;
  setPage: (page: string) => void;
  exit: () => void;
}) {
  const { user, logout } = useBusGo();
  return (
    <WorkspaceShell
      portalLabel="ADMIN CONSOLE"
      navItems={adminNav}
      page={page}
      setPage={setPage}
      exit={() => {
        logout();
        exit();
      }}
      userInitials="SA"
      userName={user?.fullName || "System Admin"}
      userRoleLabel="Administrator"
    >
      <AdminPageContent page={page} />
    </WorkspaceShell>
  );
}
