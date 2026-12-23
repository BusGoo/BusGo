import type { UserResponse } from "../api/busgoApi";
import type { Page } from "../data";
import { OperatorLogin, OperatorSignup, OperatorWorkspace } from "../components/operator";

interface OperatorAppProps {
  page: Page;
  setPage: (nextPage: Page) => void;
  navigate: (nextPage: Page) => void;
  exitToTraveller: () => void;
  onLoginSuccess: (userRole: UserResponse["role"]) => void;
}

export function OperatorApp({
  page,
  setPage,
  navigate,
  exitToTraveller,
  onLoginSuccess,
}: OperatorAppProps) {
  if (page === "login") {
    return (
      <OperatorLogin
        enter={onLoginSuccess}
        switchToSignup={() => setPage("register")}
        exit={exitToTraveller}
      />
    );
  }

  if (page === "register") {
    return (
      <OperatorSignup
        switchToLogin={() => setPage("login")}
        exit={exitToTraveller}
      />
    );
  }

  return (
    <OperatorWorkspace
      page={page}
      setPage={navigate}
      exit={exitToTraveller}
    />
  );
}
