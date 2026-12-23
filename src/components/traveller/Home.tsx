import { ArrowRight, Bus, Clock3, ShieldCheck, Star, Ticket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import heroImage from "../../assets/busgo-hero.png";
import { useBusGo } from "../../context/BusGoContext";
import type { Page } from "../../data";
import { Badge, Button, Logo } from "../shared";
import { SearchBar } from "./SearchBar";

type Navigate = (page: Page) => void;

export function Home({ navigate }: { navigate: Navigate }) {
  const { searchQuery, setSearchQuery } = useBusGo();
  const benefits: [LucideIcon, string, string][] = [
    [ShieldCheck, "Verified operators", "Every partner is reviewed for a safer journey."],
    [Ticket, "Easy online booking", "A clear, quick booking flow with no surprises."],
    [Star, "Comfort, your way", "Compare amenities and choose the right seat."],
  ];

  return (
    <main>
      <section className="hero">
        <img src={heroImage} alt="A modern blue coach travelling on an open highway" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <Badge>India’s smarter way to travel</Badge>
          <h1>
            Your journey
            <br />
            starts here.
          </h1>
          <p>Compare trusted operators, choose your perfect seat, and book in minutes.</p>
          <div className="trust">
            <span className="avatars">MK&nbsp; AS&nbsp; JR</span>
            <span>
              <b>4.9</b> from 12,000+ happy travellers
            </span>
          </div>
        </div>
        <div className="hero-search">
          <SearchBar onSearch={() => navigate("search")} />
        </div>
      </section>

      <section className="section popular">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Popular this week</span>
            <h2>Routes people love</h2>
          </div>
          <Button
            variant="ghost"
            onClick={() => {
              setSearchQuery({ ...searchQuery, source: "", destination: "" });
              navigate("search");
            }}
          >
            Explore all routes <ArrowRight size={17} />
          </Button>
        </div>

        <div className="route-grid">
          {[
            ["Bengaluru", "Chennai", "5h 45m", "from ₹980"],
            ["Bengaluru", "Hyderabad", "9h 30m", "from ₹1,250"],
            ["Hyderabad", "Bengaluru", "8h 00m", "from ₹1,100"],
          ].map(([from, to, time, price], i) => (
            <article
              className="route-card"
              key={`${from}-${to}`}
              style={{ cursor: "pointer" }}
              onClick={() => {
                setSearchQuery({ ...searchQuery, source: from, destination: to });
                navigate("search");
              }}
            >
              <div className={`route-art route-${i}`}>
                <Bus />
              </div>
              <div>
                <h3>
                  {from} <ArrowRight size={16} /> {to}
                </h3>
                <p>
                  <Clock3 size={15} /> {time}
                </p>
              </div>
              <strong>{price}</strong>
            </article>
          ))}
        </div>
        
      </section>

      <section className="why">
        <div>
          <span className="eyebrow">Travel with confidence</span>
          <h2>
            Everything you need.
            <br />
            Nothing you don’t.
          </h2>
          <p>
            From verified operators to flexible seat selection, every detail is designed to make intercity travel feel
            effortless.
          </p>
        </div>
        <div className="benefit-grid">
          {benefits.map(([Icon, title, text]) => (
            <article key={title}>
              <span>
                <Icon />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <Logo light />
        <p>Move better. Travel happier.</p>
        <div>Help Centre&nbsp;&nbsp; · &nbsp;&nbsp;Terms&nbsp;&nbsp; · &nbsp;&nbsp;Privacy</div>
        <small>© 2025 BusGo. Sample data for demonstration.</small>
      </footer>
    </main>
  );
}
