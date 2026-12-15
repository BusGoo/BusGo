import type { ReactNode } from "react";
import { Bus, ChevronDown, X } from "lucide-react";

export function Button({
  children,
  onClick,
  variant = "primary",
  icon,
  disabled = false,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  icon?: ReactNode;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      className={`btn btn-${variant} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon}
      {children}
    </button>
  );
}

export function Badge({
  children,
  tone = "blue",
}: {
  children: ReactNode;
  tone?: "blue" | "green" | "orange" | "red" | "gray";
}) {
  return (
    <span className={`badge badge-${tone}`}>
      <span className="badge-dot" />
      {children}
    </span>
  );
}

export function Field({
  label,
  placeholder,
  type = "text",
  icon,
  value,
}: {
  label?: string;
  placeholder: string;
  type?: string;
  icon?: ReactNode;
  value?: string;
}) {
  return (
    <label className="field">
      {label && <span>{label}</span>}
      <span className="input-wrap">
        {icon}
        <input type={type} placeholder={placeholder} defaultValue={value} />
      </span>
    </label>
  );
}

export function SelectField({
  label,
  value,
  options,
}: {
  label?: string;
  value: string;
  options?: string[];
}) {
  return (
    <label className="field">
      {label && <span>{label}</span>}
      <span className="input-wrap">
        <select defaultValue={value}>
          {(options || [value]).map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <ChevronDown size={16} />
      </span>
    </label>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={`logo ${light ? "logo-light" : ""}`}>
      <span>
        <Bus size={22} />
      </span>
      BusGo
    </div>
  );
}

export function InfoRows({ rows }: { rows: string[][] }) {
  return (
    <dl className="info-rows">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Modal({
  title,
  text,
  close,
  children,
}: {
  title: string;
  text: string;
  close: () => void;
  children: ReactNode;
}) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <button className="modal-close" onClick={close}>
          <X />
        </button>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="button-row">{children}</div>
      </div>
    </div>
  );
}
