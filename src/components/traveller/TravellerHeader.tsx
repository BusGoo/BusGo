import { useState } from "react";
import { Menu } from "lucide-react";
import type { Page } from "../../data";
import { Button, Logo } from "../shared";

type Navigate = (page: Page) => void;

export function TravellerHeader({
  page,
  navigate,
}: {
  page: Page;
  navigate: Navigate;
}) {
  const [menu, setMenu] = useState(false);

  return (
    <header className="site-header">
      <Logo />
      <nav className={menu ? "nav-open" : ""}>
        <button className={page === "home" ? "active" : ""} onClick={() => navigate("home")}>
          Home
        </button>
        <button className={page === "bookings" ? "active" : ""} onClick={() => navigate("bookings")}>
          My Bookings
        </button>
        <button onClick={() => navigate("profile")}>My Profile</button>
      </nav>
      <div className="header-actions">
        <Button onClick={() => navigate("login")}>
          Log in
        </Button>
      </div>
      <button className="mobile-menu" onClick={() => setMenu(!menu)}>
        <Menu />
      </button>
    </header>
  );
}
