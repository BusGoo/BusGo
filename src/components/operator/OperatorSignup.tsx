import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock3, ShieldCheck } from "lucide-react";
import { Badge, Button, Field, InfoRows, Logo } from "../shared";

export function OperatorSignup({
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
          <Badge tone="orange">Verification pending</Badge>
          <h1>We’re reviewing your account</h1>
          <p>
            Your operator registration has been received. An Admin must verify and activate your account before you can
            log in.
          </p>
          <InfoRows
            rows={[
              ["Company", "BlueLine Express"],
              ["Application ID", "OP-2025-1842"],
              ["Status", "Pending verification"],
            ]}
          />
          <Button variant="secondary" onClick={switchToLogin}>
            Back to operator login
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
          <Badge>BUSGO FOR OPERATORS</Badge>
          <h1>Grow your bus business with BusGo.</h1>
          <p>Register your company, complete verification, and reach more travellers.</p>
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
          <span className="eyebrow">Operator registration</span>
          <h2>Register as an operator</h2>
          <p>Your application will be reviewed by an Admin.</p>
          <div className="auth-fields">
            <Field label="Owner name" placeholder="Full legal name" />
            <Field label="Company / travels name" placeholder="Registered company name" />
            <Field label="Email address" placeholder="operator@company.com" type="email" />
            <Field label="Mobile number" placeholder="+91 98765 43210" />
            <Field label="Business / permit details" placeholder="Permit or registration reference" />
            <Field label="Password" placeholder="Enter password" type="password" />
            <Field label="Confirm password" placeholder="Re-enter password" type="password" />
          </div>
          <div className="account-message">
            <ShieldCheck />
            <span>
              Only verified and active operators can log in. Pending, suspended or deactivated accounts are restricted.
            </span>
          </div>
          <Button className="full" onClick={() => setSubmitted(true)}>
            Register as operator <ArrowRight size={17} />
          </Button>
          <p className="auth-switch">
            Already registered? <button onClick={switchToLogin}>Log in</button>
          </p>
        </div>
      </div>
    </div>
  );
}
