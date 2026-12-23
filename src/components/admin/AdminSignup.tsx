import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock3, ShieldCheck } from "lucide-react";
import { Badge, Button, Field, InfoRows, Logo } from "../shared";

export function AdminSignup({
  switchToLogin,
  exit,
}: {
  switchToLogin: () => void;
  exit: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="portal-auth">
        <div className="portal-brand">
          <Logo light />
          <button onClick={exit}>
            <ArrowLeft /> Traveller site
          </button>
        </div>
        <div className="pending-card">
          <span className="pending-icon">
            <Clock3 />
          </span>
          <Badge tone="orange">Approval pending</Badge>
          <h1>Admin request submitted</h1>
          <p>
            Your administrator account request has been received. A super administrator must approve and activate your
            access before you can sign in.
          </p>
          <InfoRows
            rows={[
              ["Role", "Platform Admin"],
              ["Request ID", "AD-2025-0104"],
              ["Status", "Pending approval"],
            ]}
          />
          <Button variant="secondary" onClick={switchToLogin}>
            Back to admin login
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="portal-auth">
      <div className="portal-brand">
        <Logo light />
        <button onClick={exit}>
          <ArrowLeft /> Traveller site
        </button>
      </div>
      <div className="portal-auth-grid">
        <section>
          <Badge>SECURE ADMIN ACCESS</Badge>
          <h1>Request console access.</h1>
          <p>Create an administrator account request to help manage operators, routes, and platform health.</p>
          <div className="portal-points">
            <span>
              <Check /> Real-time operational insights
            </span>
            <span>
              <Check /> Role-based secure access
            </span>
            <span>
              <Check /> Clear issue and complaint tracking
            </span>
          </div>
        </section>
        <div className="auth-form portal-form">
          <span className="eyebrow">Admin registration</span>
          <h2>Create admin account</h2>
          <p>Access requires approval from an existing super admin.</p>
          <div className="auth-fields">
            <Field label="Full name" placeholder="Administrator full name" />
            <Field label="Official email" placeholder="admin@busgo.com" type="email" />
            <Field label="Mobile number" placeholder="+91 98765 43210" />
            <Field label="Employee / invite code" placeholder="BG-ADM-XXXX" />
            <Field label="Password" placeholder="At least 8 characters" type="password" />
            <Field label="Confirm password" placeholder="Re-enter password" type="password" />
          </div>
          <div className="account-message">
            <ShieldCheck />
            <span>This portal is restricted to authorized BusGo administrators.</span>
          </div>
          <Button className="full" onClick={() => setSubmitted(true)}>
            Request admin access <ArrowRight size={17} />
          </Button>
          <p className="auth-switch">
            Already have access? <button onClick={switchToLogin}>Log in</button>
          </p>
        </div>
      </div>
    </div>
  );
}
