import type { UserResponse } from "../api/busgoApi";
import type { Page, Role } from "../data";
import {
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
  TravellerLogin,
  TravellerSignup,
} from "../components/traveller";

interface TravellerAppProps {
  page: Page;
  navigate: (nextPage: Page) => void;
  showRoleChooser: boolean;
  openRoleChooser: () => void;
  closeRoleChooser: () => void;
  selectRole: (nextRole: Role, nextPage?: Page) => void;
  onLoginSuccess: (userRole: UserResponse["role"]) => void;
}

function renderTravellerPage(
  page: Page,
  navigate: (nextPage: Page) => void,
  onLoginSuccess: (userRole: UserResponse["role"]) => void,
  selectRole: (nextRole: Role, nextPage?: Page) => void
) {
  switch (page) {
    case "home":
      return <Home navigate={navigate} />;
    case "search":
      return <SearchResults navigate={navigate} />;
    case "seats":
      return <Seats navigate={navigate} />;
    case "passengers":
      return <Passengers navigate={navigate} />;
    case "confirmation":
      return <Confirmation navigate={navigate} />;
    case "bookings":
      return <MyBookings navigate={navigate} />;
    case "booking-detail":
      return <BookingDetail navigate={navigate} />;
    case "login":
      return <TravellerLogin navigate={navigate} onLoginSuccess={onLoginSuccess} />;
    case "register":
      return <TravellerSignup navigate={navigate} selectRole={selectRole} />;
    default:
      return <Profile />;
  }
}

export function TravellerApp({
  page,
  navigate,
  showRoleChooser,
  closeRoleChooser,
  selectRole,
  onLoginSuccess,
}: TravellerAppProps) {
  const isAuthPage = page === "login" || page === "register";

  return (
    <div className="app">
      {!isAuthPage && (
        <TravellerHeader
          page={page}
          navigate={navigate}
        />
      )}

      {renderTravellerPage(page, navigate, onLoginSuccess, selectRole)}

      {showRoleChooser && (
        <RoleChooser close={closeRoleChooser} choose={selectRole} />
      )}
    </div>
  );
}
