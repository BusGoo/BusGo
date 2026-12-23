import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Badge, Button, Field, Logo } from "../shared";

export function OperatorLogin({
  enter,
  switchToSignup,
  exit,
}: {
  enter: () => void;
  switchToSignup: () => void;
  exit: () => void;
}) {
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
          <h1>Keep your fleet moving.</h1>
          <p>Trips, passengers, schedules and revenue—all in one place.</p>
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
          <span className="eyebrow">Operator portal</span>
          <h2>Welcome back</h2>
          <p>Enter your credentials to continue.</p>
          <div className="auth-fields">
            <Field label="Email address" placeholder="operator@company.com" type="email" />
            <Field label="Password" placeholder="Enter password" type="password" />
          </div>
          <div className="account-message">
            <ShieldCheck />
            <span>
              Only verified and active operators can log in. Pending, suspended or deactivated accounts are restricted.
            </span>
          </div>
          <Button className="full" onClick={enter}>
            Log in to dashboard <ArrowRight size={17} />
          </Button>
          <p className="auth-switch">
            New operator? <button onClick={switchToSignup}>Register company</button>
          </p>
        </div>
      </div>
    </div>
  );
}
