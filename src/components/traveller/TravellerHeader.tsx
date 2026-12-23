import { useState } from "react";
import { Menu } from "lucide-react";
import type { Page } from "../../data";
import { Button, Logo } from "../shared";

type Navigate = (page: Page) => void;

export function TravellerHeader({
  page,
  navigate,
  openRole,
}: {
  page: Page;
  navigate: Navigate;
  openRole: () => void;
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
        <button className="role-link" onClick={openRole}>
          Operator / Admin
        </button>
        <Button variant="secondary" onClick={() => navigate("login")}>
          Log in
        </Button>
        <Button onClick={() => navigate("register")}>Create account</Button>
      </div>
      <button className="mobile-menu" onClick={() => setMenu(!menu)}>
        <Menu />
      </button>
    </header>
  );
}
