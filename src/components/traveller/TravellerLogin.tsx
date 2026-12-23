import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { busgoApi, type UserResponse } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import type { Page } from "../../data";
import { Badge, Button, Field, Logo } from "../shared";

export function TravellerLogin({
  navigate,
  onLoginSuccess,
}: {
  navigate: (page: Page) => void;
  onLoginSuccess: (userRole: UserResponse["role"]) => void;
}) {
  const { setAuth } = useBusGo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await busgoApi.login(email, password);
      setAuth(res.token, res.user);
      onLoginSuccess(res.user.role);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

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
        <button className="back" onClick={() => navigate("home")}>
          <ArrowLeft size={17} /> Back home
        </button>
        <div>
          <span className="eyebrow">Welcome back</span>
          <h1>Log in to BusGo</h1>
          <p>Enter your email and password to continue.</p>
        </div>
        {error && <p style={{ color: "#dc2626", fontSize: 14, margin: 0 }}>{error}</p>}
        <div className="auth-fields">
          <Field label="Email address" placeholder="you@example.com" type="email" value={email} onChange={setEmail} />
          <Field label="Password" placeholder="Enter your password" type="password" value={password} onChange={setPassword} />
        </div>
        <button className="forgot">Forgot password?</button>
        <Button className="full" onClick={handleLogin} disabled={loading}>
          {loading ? "Logging in..." : "Log in"} <ArrowRight size={17} />
        </Button>
        <p className="auth-switch">
          New to BusGo? <button onClick={() => navigate("register")}>Register now</button>
        </p>
      </div>
    </div>
  );
}
