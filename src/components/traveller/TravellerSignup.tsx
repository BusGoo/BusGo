import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Page } from "../../data";
import { Badge, Button, Field, Logo } from "../shared";

export function TravellerSignup({ navigate }: { navigate: (page: Page) => void }) {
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
          <span className="eyebrow">Join BusGo</span>
          <h1>Create your account</h1>
          <p>Start booking better journeys today.</p>
        </div>
        <div className="auth-fields">
          <Field label="Full name" placeholder="Your full name" />
          <Field label="Email address" placeholder="maya@example.com" type="email" />
          <Field label="Mobile number" placeholder="+91 98765 43210" />
          <Field label="Password" placeholder="At least 8 characters" type="password" />
          <Field label="Confirm password" placeholder="Re-enter password" type="password" />
        </div>
        <Button className="full" onClick={() => navigate("login")}>
          Create account <ArrowRight size={17} />
        </Button>
        <p className="auth-switch">
          Already have an account? <button onClick={() => navigate("login")}>Log in</button>
        </p>
      </div>
    </div>
  );
}
