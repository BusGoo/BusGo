import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { busgoApi, type UserResponse } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import { Badge, Button, Field, Logo } from "../shared";

export function OperatorLogin({
  enter,
  switchToSignup,
  exit,
}: {
  enter: (userRole: UserResponse["role"]) => void;
  switchToSignup: () => void;
  exit: () => void;
}) {
  const { setAuth } = useBusGo();
  const [email, setEmail] = useState("arun@blueline.in");
  const [password, setPassword] = useState("pass123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await busgoApi.login(email, password);
      setAuth(res.token, res.user);
      enter(res.user.role);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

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
          {error && <p style={{ color: "#dc2626", fontSize: 14, margin: 0 }}>{error}</p>}
          <div className="auth-fields">
            <Field label="Email address" placeholder="operator@company.com" type="email" value={email} onChange={setEmail} />
            <Field label="Password" placeholder="Enter password" type="password" value={password} onChange={setPassword} />
          </div>
          <div className="account-message">
            <ShieldCheck />
            <span>
              Only verified and active operators can log in. Pending, suspended or deactivated accounts are restricted.
            </span>
          </div>
          <Button className="full" onClick={handleLogin} disabled={loading}>
            {loading ? "Logging in..." : "Log in to dashboard"} <ArrowRight size={17} />
          </Button>
          <p className="auth-switch">
            New operator? <button onClick={switchToSignup}>Register company</button>
          </p>
        </div>
      </div>
    </div>
  );
}
