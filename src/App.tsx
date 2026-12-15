import { useState } from "react";
import type { Role, Page } from "./data";
import {
  Auth,
  BookingDetail,
  Confirmation,
  Home,
  MyBookings,
  Passengers,
  Profile,
  RoleChooser,
  SearchResults,
  Seats,
  TravellerHeader,
} from "./components/Traveller";
import { PortalAuth, Workspace } from "./components/Workspace";

export default function App() {
  const [role, setRole] = useState<Role>("traveller");
  const [page, setPage] = useState<Page>("home");
  const [roleChooser, setRoleChooser] = useState(false);

  const navigate = (nextPage: Page) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chooseRole = (nextRole: Role) => {
    setRole(nextRole);
    setPage("login");
    setRoleChooser(false);
  };

  if (role !== "traveller" && page === "login") {
    return (
      <PortalAuth
        role={role}
        enter={() => setPage("dashboard")}
        exit={() => {
          setRole("traveller");
          setPage("home");
        }}
      />
    );
  }

  if (role !== "traveller") {
    return (
      <Workspace
        role={role}
        page={page}
        setPage={navigate}
        exit={() => {
          setRole("traveller");
          setPage("home");
        }}
      />
    );
  }

  let travellerPage;
  if (page === "home") travellerPage = <Home navigate={navigate} />;
  else if (page === "search") travellerPage = <SearchResults navigate={navigate} />;
  else if (page === "seats") travellerPage = <Seats navigate={navigate} />;
  else if (page === "passengers") travellerPage = <Passengers navigate={navigate} />;
  else if (page === "confirmation") travellerPage = <Confirmation navigate={navigate} />;
  else if (page === "bookings") travellerPage = <MyBookings navigate={navigate} />;
  else if (page === "booking-detail") travellerPage = <BookingDetail navigate={navigate} />;
  else if (page === "login" || page === "register") {
    travellerPage = <Auth type={page as "login" | "register"} navigate={navigate} />;
  } else {
    travellerPage = <Profile />;
  }

  const auth = page === "login" || page === "register";
  return (
    <div className="app">
      {!auth && <TravellerHeader page={page} navigate={navigate} openRole={() => setRoleChooser(true)} />}
      {travellerPage}
      {roleChooser && <RoleChooser close={() => setRoleChooser(false)} choose={chooseRole} />}
    </div>
  );
}
