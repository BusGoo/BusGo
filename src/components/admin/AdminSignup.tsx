import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { busgoApi } from "../../api/busgoApi";
import { Badge, Button, Field, InfoRows, Logo } from "../shared";

export function AdminSignup({
  switchToLogin,
  exit,
}: {
  switchToLogin: () => void;
  exit: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!fullName.trim() || !email.trim()) {
      setError("Full name and email are required");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await busgoApi.registerAdmin({
        fullName: fullName.trim(),
        email: email.trim(),
        mobile: mobile.trim() || undefined,
        password,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Admin registration failed");
    } finally {
      setLoading(false);
    }
  };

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
            <Check />
          </span>
          <Badge tone="green">Account created</Badge>
          <h1>Admin account registered</h1>
          <p>Your administrator account has been saved. You can now sign in with your email and password.</p>
          <InfoRows
            rows={[
              ["Name", fullName],
              ["Email", email],
              ["Role", "Platform Admin"],
              ["Status", "Active"],
            ]}
          />
          <Button variant="secondary" onClick={switchToLogin}>
            Go to admin login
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
          <p>Create an administrator account to help manage operators, routes, and platform health.</p>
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
          <p>Register an administrator account in the database.</p>
          {error && <p style={{ color: "#dc2626", fontSize: 14, margin: 0 }}>{error}</p>}
          <div className="auth-fields">
            <Field label="Full name" placeholder="Administrator full name" value={fullName} onChange={setFullName} />
            <Field label="Official email" placeholder="admin@busgo.in" type="email" value={email} onChange={setEmail} />
            <Field label="Mobile number" placeholder="+91 98765 43210" value={mobile} onChange={setMobile} />
            <Field label="Password" placeholder="At least 6 characters" type="password" value={password} onChange={setPassword} />
            <Field label="Confirm password" placeholder="Re-enter password" type="password" value={confirmPassword} onChange={setConfirmPassword} />
          </div>
          <div className="account-message">
            <ShieldCheck />
            <span>This portal is restricted to authorized BusGo administrators.</span>
          </div>
          <Button className="full" onClick={handleSubmit} disabled={loading}>
            {loading ? "Creating account..." : "Create admin account"} <ArrowRight size={17} />
          </Button>
          <p className="auth-switch">
            Already have access? <button onClick={switchToLogin}>Log in</button>
          </p>
        </div>
      </div>
    </div>
  );
}
