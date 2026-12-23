import { ArrowRight, Bus, ShieldCheck, X } from "lucide-react";

export function RoleChooser({ choose, close }: { choose: (role: "operator" | "admin") => void; close: () => void }) {
  return (
    <div className="modal-backdrop">
      <div className="modal role-modal">
        <button className="modal-close" onClick={close}>
          <X />
        </button>
        <span className="eyebrow">Switch workspace</span>
        <h2>How are you using BusGo?</h2>
        <p>Choose a role to explore its complete experience.</p>
        <div className="role-options">
          <button onClick={() => choose("operator")}>
            <span>
              <Bus />
            </span>
            <b>Bus Operator</b>
            <small>Manage buses, trips and reports</small>
            <ArrowRight />
          </button>
          <button onClick={() => choose("admin")}>
            <span>
              <ShieldCheck />
            </span>
            <b>Platform Admin</b>
            <small>Monitor and manage the network</small>
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
