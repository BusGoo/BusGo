import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Page } from "../../data";
import { Badge, Button, Field, Logo } from "../shared";

export function TravellerLogin({ navigate }: { navigate: (page: Page) => void }) {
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
          <p>Continue to your bookings and saved trips.</p>
        </div>
        <div className="auth-fields">
          <Field label="Email or username" placeholder="maya@example.com" type="email" />
          <Field label="Password" placeholder="At least 8 characters" type="password" />
        </div>
        <button className="forgot">Forgot password?</button>
        <Button className="full" onClick={() => navigate("profile")}>
          Log in <ArrowRight size={17} />
        </Button>
        <p className="auth-switch">
          New to BusGo? <button onClick={() => navigate("register")}>Create account</button>
        </p>
      </div>
    </div>
  );
}
