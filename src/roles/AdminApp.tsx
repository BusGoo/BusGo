import type { Page } from "../data";
import { AdminLogin, AdminSignup, AdminWorkspace } from "../components/admin";

interface AdminAppProps {
  page: Page;
  setPage: (nextPage: Page) => void;
  navigate: (nextPage: Page) => void;
  exitToTraveller: () => void;
}

export function AdminApp({
  page,
  setPage,
  navigate,
  exitToTraveller,
}: AdminAppProps) {
  if (page === "login") {
    return (
      <AdminLogin
        enter={() => setPage("dashboard")}
        switchToSignup={() => setPage("register")}
        exit={exitToTraveller}
      />
    );
  }

  if (page === "register") {
    return (
      <AdminSignup
        switchToLogin={() => setPage("login")}
        exit={exitToTraveller}
      />
    );
  }

  return (
    <AdminWorkspace
      page={page}
      setPage={navigate}
      exit={exitToTraveller}
    />
  );
}
