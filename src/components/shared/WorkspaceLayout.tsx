import type { ReactNode } from "react";
import {
  ArrowLeft,
  Bell,
  Bus,
  ChevronDown,
  CircleUserRound,
  LayoutDashboard,
  MoreHorizontal,
  Search,
  Ticket,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge, Logo } from "./ui";

export function StatCard({
  label,
  value,
  trend,
  icon: Icon,
}: {
  label: string;
  value: string;
  trend?: string;
  icon: LucideIcon;
}) {
  return (
    <article className="stat-card">
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        {trend && (
          <small>
            <TrendingUp size={14} /> {trend}
          </small>
        )}
      </div>
      <i>
        <Icon />
      </i>
    </article>
  );
}

export function DataTable({
  columns,
  rows,
  actions = true,
}: {
  columns: string[];
  rows: string[][];
  actions?: boolean;
}) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
            {actions && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((value, columnIndex) => (
                <td key={columnIndex}>
                  {columnIndex === row.length - 1 &&
                  ["Active", "Confirmed", "Pending", "Open", "Verified", "Resolved"].some((status) =>
                    value.includes(status),
                  ) ? (
                    <Badge tone={value.includes("Pending") || value.includes("Open") ? "orange" : "green"}>
                      {value}
                    </Badge>
                  ) : (
                    value
                  )}
                </td>
              ))}
              {actions && (
                <td>
                  <button className="icon-btn">
                    <MoreHorizontal />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Chart({ bars = [38, 55, 44, 72, 60, 84, 70] }: { bars?: number[] }) {
  return (
    <div className="chart">
      {bars.map((value, i) => (
        <div key={i}>
          <span style={{ height: `${value}%` }} />
          <small>{["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"][i]}</small>
        </div>
      ))}
    </div>
  );
}

export interface WorkspacePanelConfig {
  eyebrow: string;
  title: string;
  desc: string;
  button?: string;
  columns: string[];
  rows: string[][];
}

export function WorkspaceShell({
  portalLabel,
  navItems,
  page,
  setPage,
  exit,
  userInitials,
  userName,
  userRoleLabel,
  children,
}: {
  portalLabel: string;
  navItems: readonly (readonly [string, string])[];
  page: string;
  setPage: (page: string) => void;
  exit: () => void;
  userInitials: string;
  userName: string;
  userRoleLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="workspace">
      <aside className="sidebar">
        <Logo light />
        <div className="workspace-label">{portalLabel}</div>
        <nav>
          {navItems.map(([id, label], i) => (
            <button key={id} className={page === id ? "active" : ""} onClick={() => setPage(id)}>
              {i === 0 ? (
                <LayoutDashboard />
              ) : i === 1 ? (
                <CircleUserRound />
              ) : i % 3 === 0 ? (
                <Ticket />
              ) : (
                <Bus />
              )}
              {label}
            </button>
          ))}
        </nav>
        <button className="sidebar-exit" onClick={exit}>
          <ArrowLeft /> Back to traveller site
        </button>
      </aside>
      <div className="workspace-main">
        <header className="topbar">
          <div className="mobile-brand">
            <Logo />
          </div>
          <div className="top-search">
            <Search />
            <input placeholder="Search anything..." />
          </div>
          <div className="top-actions">
            <button>
              <Bell />
            </button>
            <div className="top-profile">
              <span>{userInitials}</span>
              <div>
                <b>{userName}</b>
                <small>{userRoleLabel}</small>
              </div>
              <ChevronDown />
            </div>
          </div>
        </header>
        <main className="workspace-content">{children}</main>
      </div>
    </div>
  );
}
