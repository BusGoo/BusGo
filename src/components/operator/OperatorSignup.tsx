import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Clock3, ShieldCheck } from "lucide-react";
import { busgoApi } from "../../api/busgoApi";
import { Badge, Button, Field, InfoRows, Logo } from "../shared";

export function OperatorSignup({
  switchToLogin,
  exit,
}: {
  switchToLogin: () => void;
  exit: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    try {
      await busgoApi.registerOperator({
        fullName,
        companyName,
        email,
        mobile,
        licenseNumber,
        address,
        password,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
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
              ["Company", companyName],
              ["Owner", fullName],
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
          {error && <p style={{ color: "#dc2626", fontSize: 14, margin: 0 }}>{error}</p>}
          <div className="auth-fields">
            <Field label="Owner name" placeholder="Full legal name" value={fullName} onChange={setFullName} />
            <Field label="Company / travels name" placeholder="Registered company name" value={companyName} onChange={setCompanyName} />
            <Field label="Email address" placeholder="operator@company.com" type="email" value={email} onChange={setEmail} />
            <Field label="Mobile number" placeholder="+91 98765 43210" value={mobile} onChange={setMobile} />
            <Field label="License number" placeholder="KA-OP-2026-002" value={licenseNumber} onChange={setLicenseNumber} />
            <Field label="City / Address" placeholder="Bengaluru, Karnataka" value={address} onChange={setAddress} />
            <Field label="Password" placeholder="At least 6 characters" type="password" value={password} onChange={setPassword} />
          </div>
          <div className="account-message">
            <ShieldCheck />
            <span>Your account starts in Pending status until verified by an Admin.</span>
          </div>
          <Button className="full" onClick={handleSubmit} disabled={loading}>
            {loading ? "Submitting..." : "Submit application"} <ArrowRight size={17} />
          </Button>
          <p className="auth-switch">
            Already registered? <button onClick={switchToLogin}>Log in</button>
          </p>
        </div>
      </div>
    </div>
  );
}
