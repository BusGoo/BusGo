import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Badge, Button, Field, Logo } from "../shared";

export function AdminLogin({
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
          <Badge>SECURE ADMIN ACCESS</Badge>
          <h1>Run the network with confidence.</h1>
          <p>Monitor operators, bookings and platform operations from one secure console.</p>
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
          <span className="eyebrow">Admin console</span>
          <h2>Admin login</h2>
          <p>Enter your credentials to continue.</p>
          <div className="auth-fields">
            <Field label="Admin email / username" placeholder="admin@busgo.com" type="email" />
            <Field label="Password" placeholder="Enter password" type="password" />
          </div>
          <div className="account-message">
            <ShieldCheck />
            <span>This portal is restricted to authorized BusGo administrators.</span>
          </div>
          <Button className="full" onClick={enter}>
            Login as Admin <ArrowRight size={17} />
          </Button>
          <p className="auth-switch">
            Need an admin account? <button onClick={switchToSignup}>Request access</button>
          </p>
        </div>
      </div>
    </div>
  );
}
