import { useState } from "react";
import type { UserResponse } from "./api/busgoApi";
import type { Role, Page } from "./data";
import { TravellerApp } from "./roles/TravellerApp";
import { OperatorApp } from "./roles/OperatorApp";
import { AdminApp } from "./roles/AdminApp";

export default function App() {
  const [role, setRole] = useState<Role>("traveller");
  const [page, setPage] = useState<Page>("home");
  const [showRoleChooser, setShowRoleChooser] = useState(false);

  const navigate = (nextPage: Page) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectRole = (nextRole: Role, nextPage: Page = "login") => {
    setRole(nextRole);
    setPage(nextPage);
    setShowRoleChooser(false);
  };

  const exitToTraveller = () => {
    setRole("traveller");
    setPage("home");
  };

  const routeByUserRole = (userRole: UserResponse["role"]) => {
    if (userRole === "ADMIN") {
      setRole("admin");
      navigate("dashboard");
    } else if (userRole === "OPERATOR") {
      setRole("operator");
      navigate("dashboard");
    } else {
      setRole("traveller");
      navigate("profile");
    }
    setShowRoleChooser(false);
  };

  if (role === "operator") {
    return (
      <OperatorApp
        page={page}
        setPage={setPage}
        navigate={navigate}
        exitToTraveller={exitToTraveller}
        onLoginSuccess={routeByUserRole}
      />
    );
  }

  if (role === "admin") {
    return (
      <AdminApp
        page={page}
        setPage={setPage}
        navigate={navigate}
        exitToTraveller={exitToTraveller}
        onLoginSuccess={routeByUserRole}
      />
    );
  }

  return (
    <TravellerApp
      page={page}
      navigate={navigate}
      showRoleChooser={showRoleChooser}
      openRoleChooser={() => setShowRoleChooser(true)}
      closeRoleChooser={() => setShowRoleChooser(false)}
      selectRole={selectRole}
      onLoginSuccess={routeByUserRole}
    />
  );
}
