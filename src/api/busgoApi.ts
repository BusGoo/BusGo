import { apiRequest } from "./client";

export interface UserResponse {
  id: number;
  fullName: string;
  email: string;
  mobile: string | null;
  role: "TRAVELLER" | "OPERATOR" | "ADMIN";
  status: "ACTIVE" | "DEACTIVATED";
}

export interface AuthResponse {
  token: string;
  user: UserResponse;
}

export interface TripSummaryResponse {
  scheduleId: number;
  operatorName: string;
  busNumber: string;
  busType: string;
  amenities: string | null;
  source: string;
  destination: string;
  intermediateStops: string | null;
  departureTime: string;
  arrivalTime: string;
  duration: string | null;
  operatingDays: string | null;
  fare: number;
  totalSeats: number;
  availableSeats: number;
}

export interface SeatMapResponse {
  scheduleId: number;
  journeyDate: string;
  totalSeats: number;
  bookedSeats: string[];
  blockedSeats: string[];
}

export interface PassengerDto {
  fullName: string;
  age: number;
  gender: string;
  seatNumber: string;
}

export interface BookingResponse {
  id: number;
  bookingCode: string;
  travellerName: string;
  operatorName: string;
  busNumber: string;
  route: string;
  journeyDate: string;
  departureTime: string;
  arrivalTime: string;
  seatNumbers: string;
  totalFare: number;
  status: "CONFIRMED" | "PENDING" | "CANCELLED" | "COMPLETED";
  cancellationReason: string | null;
  createdAt: string;
  passengers: PassengerDto[];
}

export interface OperatorProfileResponse {
  id: number;
  companyName: string;
  ownerName: string;
  contactEmail: string | null;
  contactPhone: string | null;
  address: string | null;
  licenseNumber: string | null;
  verificationStatus: "PENDING" | "VERIFIED" | "SUSPENDED" | "REJECTED";
}

export interface BusResponse {
  id: number;
  busNumber: string;
  busType: string;
  capacity: number;
  amenities: string | null;
  blockedSeats: string | null;
  active: boolean;
}

export interface RouteResponse {
  id: number;
  source: string;
  destination: string;
  intermediateStops: string | null;
  active: boolean;
}

export interface ScheduleResponse {
  id: number;
  busId: number;
  busNumber: string;
  routeId: number;
  routeLabel: string;
  departureTime: string;
  arrivalTime: string;
  duration: string | null;
  operatingDays: string | null;
  fare: number;
  active: boolean;
}

export interface OperatorDashboardResponse {
  totalBuses: number;
  totalRoutes: number;
  totalSchedules: number;
  totalBookings: number;
  totalRevenue: number;
}

export interface AdminDashboardResponse {
  totalTravellers: number;
  totalOperators: number;
  pendingOperators: number;
  totalBuses: number;
  totalBookings: number;
  openComplaints: number;
  totalRevenue: number;
}

export interface ComplaintResponse {
  id: number;
  complaintCode: string;
  submittedByName: string;
  submittedByRole: string;
  bookingCode: string | null;
  title: string;
  description: string | null;
  status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
  adminResolution: string | null;
  createdAt: string;
}

export const busgoApi = {
  // Auth
  login: (email: string, password: string) =>
    apiRequest<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  registerTraveller: (payload: { fullName: string; email: string; mobile?: string; password: string }) =>
    apiRequest<AuthResponse>("/auth/register/traveller", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  registerOperator: (payload: {
    fullName: string;
    email: string;
    mobile?: string;
    password: string;
    companyName: string;
    licenseNumber?: string;
    address?: string;
  }) =>
    apiRequest<AuthResponse>("/auth/register/operator", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  registerAdmin: (payload: { fullName: string; email: string; mobile?: string; password: string }) =>
    apiRequest<AuthResponse>("/auth/register/admin", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  me: () => apiRequest<UserResponse>("/auth/me"),
  updateMe: (payload: { fullName: string; mobile?: string }) =>
    apiRequest<UserResponse>("/auth/me", {
      method: "PUT",
      body: JSON.stringify(payload),
    }),

  // Trips
  searchTrips: (source: string, destination: string, date?: string) => {
    const params = new URLSearchParams();
    if (source.trim()) params.set("source", source.trim());
    if (destination.trim()) params.set("destination", destination.trim());
    if (date) params.set("date", date);
    return apiRequest<TripSummaryResponse[]>(`/trips/search?${params.toString()}`);
  },
  getSeatMap: (scheduleId: number, date?: string) => {
    const params = date ? `?date=${encodeURIComponent(date)}` : "";
    return apiRequest<SeatMapResponse>(`/trips/${scheduleId}/seats${params}`);
  },

  // Bookings
  createBooking: (payload: { scheduleId: number; journeyDate: string; passengers: PassengerDto[] }) =>
    apiRequest<BookingResponse>("/bookings", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  myBookings: () => apiRequest<BookingResponse[]>("/bookings/my"),
  getBooking: (id: number) => apiRequest<BookingResponse>(`/bookings/${id}`),
  cancelBooking: (id: number, reason?: string) =>
    apiRequest<BookingResponse>(`/bookings/${id}/cancel`, {
      method: "POST",
      body: JSON.stringify({ reason: reason || "Cancelled by traveller" }),
    }),

  // Operator
  operatorDashboard: () => apiRequest<OperatorDashboardResponse>("/operator/dashboard"),
  operatorProfile: () => apiRequest<OperatorProfileResponse>("/operator/profile"),
  updateOperatorProfile: (payload: Omit<OperatorProfileResponse, "id" | "verificationStatus">) =>
    apiRequest<OperatorProfileResponse>("/operator/profile", {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  operatorBuses: () => apiRequest<BusResponse[]>("/operator/buses"),
  operatorRoutes: () => apiRequest<RouteResponse[]>("/operator/routes"),
  operatorSchedules: () => apiRequest<ScheduleResponse[]>("/operator/schedules"),
  operatorBookings: () => apiRequest<BookingResponse[]>("/operator/bookings"),

  // Admin
  adminDashboard: () => apiRequest<AdminDashboardResponse>("/admin/dashboard"),
  adminTravellers: () => apiRequest<UserResponse[]>("/admin/travellers"),
  adminOperators: () => apiRequest<OperatorProfileResponse[]>("/admin/operators"),
  adminBuses: () => apiRequest<BusResponse[]>("/admin/buses"),
  adminSchedules: () => apiRequest<ScheduleResponse[]>("/admin/schedules"),
  adminBookings: () => apiRequest<BookingResponse[]>("/admin/bookings"),

  // Complaints
  myComplaints: () => apiRequest<ComplaintResponse[]>("/complaints/my"),
  allComplaints: () => apiRequest<ComplaintResponse[]>("/complaints"),
};
