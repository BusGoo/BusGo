import { useState } from "react";
import { ArrowLeft, ArrowRight, Bus, ShieldCheck, User } from "lucide-react";
import { busgoApi } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import type { Page, Role } from "../../data";
import { Badge, Button, Field, Logo } from "../shared";

export function TravellerSignup({
  navigate,
  selectRole,
}: {
  navigate: (page: Page) => void;
  selectRole?: (role: Role, nextPage?: Page) => void;
}) {
  const { setAuth } = useBusGo();
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await busgoApi.registerTraveller({ fullName, email, mobile, password });
      setAuth(res.token, res.user);
      navigate("profile");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  if (selectedRole === null) {
    return (
      <div className="auth-page">
        <div className="auth-aside">
          <Logo light />
          <div>
            <Badge>Join BusGo</Badge>
            <h1>
              Travel farther.
              <br />
              Plan smarter.
            </h1>
            <p>Choose your role to register or sign in to BusGo.</p>
          </div>
          <small>Safe booking · Verified operators · Real-time seats</small>
        </div>
        <div className="auth-form">
          <button className="back" onClick={() => navigate("login")}>
            <ArrowLeft size={17} /> Back to login
          </button>
          <div>
            <span className="eyebrow">Register now</span>
            <h1>Choose account type</h1>
            <p>Select how you want to join BusGo.</p>
          </div>
          <div className="role-options" style={{ margin: "24px 0" }}>
            <button onClick={() => setSelectedRole("traveller")}>
              <span>
                <User />
              </span>
              <b>Register as Traveller</b>
              <small>Search routes, select seats, and book tickets</small>
              <ArrowRight />
            </button>
            <button onClick={() => selectRole?.("operator", "register")}>
              <span>
                <Bus />
              </span>
              <b>Register as Operator</b>
              <small>Manage buses, trips, schedules, and reports</small>
              <ArrowRight />
            </button>
            <button onClick={() => selectRole?.("admin", "register")}>
              <span>
                <ShieldCheck />
              </span>
              <b>Register as Admin</b>
              <small>Request access to monitor and manage the network</small>
              <ArrowRight />
            </button>
          </div>
          <p className="auth-switch">
            Already have an account? <button onClick={() => navigate("login")}>Log in</button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-aside">
        <Logo light />
        <div>
          <Badge>Trusted by 12,000+ travellers</Badge>
          <h1>
            Travel farther.
            <br />
            Plan smarter.
          </h1>
          <p>One account for every route, every seat, every journey.</p>
        </div>
        <small>Safe booking · Verified operators · Real-time seats</small>
      </div>
      <div className="auth-form">
        <button className="back" onClick={() => setSelectedRole(null)}>
          <ArrowLeft size={17} /> Choose account type
        </button>
        <div>
          <span className="eyebrow">Join BusGo</span>
          <h1>Create traveller account</h1>
          <p>Start booking better journeys today.</p>
        </div>
        {error && <p style={{ color: "#dc2626", fontSize: 14, margin: 0 }}>{error}</p>}
        <div className="auth-fields">
          <Field label="Full name" placeholder="Your full name" value={fullName} onChange={setFullName} />
          <Field label="Email address" placeholder="you@example.com" type="email" value={email} onChange={setEmail} />
          <Field label="Mobile number" placeholder="+91 98765 43210" value={mobile} onChange={setMobile} />
          <Field label="Password" placeholder="At least 6 characters" type="password" value={password} onChange={setPassword} />
          <Field label="Confirm password" placeholder="Re-enter password" type="password" value={confirmPassword} onChange={setConfirmPassword} />
        </div>
        <Button className="full" onClick={handleSignup} disabled={loading}>
          {loading ? "Creating account..." : "Create account"} <ArrowRight size={17} />
        </Button>
        <p className="auth-switch">
          Already have an account? <button onClick={() => navigate("login")}>Log in</button>
        </p>
      </div>
    </div>
  );
}
