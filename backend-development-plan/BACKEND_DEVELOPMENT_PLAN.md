# BusGo Backend Development Plan

## 1. Purpose and Outcome

Use this roadmap to build the BusGo backend independently using C#, ASP.NET Core Web API, Entity Framework Core and SQL Server, then connect it to the existing React frontend.

This is a plan, not an implementation. It intentionally does not generate controllers, entities, database tables, migrations, endpoints or backend code.

### What the current frontend gives you

- Three role experiences: Traveller, Bus Operator and Admin
- Screen layouts, input fields, labels and example data
- Navigation and local-only interactive UI
- A starting view of the information each actor needs

### What the current frontend does not give you

- API contracts or API calls
- A database schema
- Real authentication or authorization
- Validated forms or persistent profiles
- Real routes, schedules, seat inventory, bookings, payments or refunds
- Agreed business rules for cancellation, payment or booking state

Treat UI text and mock data as examples, not as authoritative business rules.

---

## 2. Recommended Working Method

Work in small vertical slices. For each feature:

1. Read the corresponding requirement IDs.
2. Write down the business rule and unresolved questions.
3. Define the request and response shape.
4. Define validation and authorization.
5. Implement the smallest backend slice.
6. Add automated tests.
7. Test the API independently.
8. Connect the matching frontend page.
9. Verify success, validation failure, authorization failure and empty states.
10. Update this plan and the API notes.

Do not build every database table first, then every controller, then every UI call. Complete one coherent capability at a time after the foundational phases.

---

## 3. Phase 0 — Confirm Scope and Decisions

### Goal

Prevent the backend from encoding assumptions that have not been approved.

### Tasks

- Keep the requirements document available as the source for requirement IDs.
- Review `REQUIREMENTS_AND_FRONTEND_TRACEABILITY.md`.
- Record a product owner or decision-maker for unclear rules.
- Agree what “booking” means: temporary seat hold, confirmed reservation, or both.
- Decide whether payment is part of the first release. FR-T11 currently says payment is under consideration.
- If payment is included, decide provider, payment lifecycle, failure behavior, refunds, webhook verification and reconciliation before implementing.
- Define cancellation eligibility, timing, fee/refund behavior and who can cancel.
- Define what happens to bookings if an operator cancels/reschedules a trip.
- Define minimum passenger fields, age handling and contact requirements.
- Define how an Admin account is provisioned.
- Define operator verification evidence and approval/rejection process.
- Define whether deactivation blocks future trips, existing trips, or both.
- Define record retention and personal-data handling.
- Confirm target .NET SDK, SQL Server version, deployment target and development environments.
- Decide whether the frontend and API are deployed on the same origin or separately.

### Deliverables

- Completed decisions checklist
- Agreed first-release scope
- Requirement-to-test acceptance criteria
- List of explicitly deferred functionality

### Exit gate

Do not start booking/payment implementation until the payment and cancellation decisions are explicit.

---

## 4. Phase 1 — Prepare the Development Environment

### Goal

Create a reproducible local toolchain before writing application behavior.

### Tasks

- Install or verify a supported .NET SDK. For a new project, prefer a supported LTS release compatible with the deployment environment; verify the installed SDK rather than assuming a version.
- Install or verify SQL Server and a management client appropriate to the chosen environment.
- Confirm Git is initialized and secrets are excluded from source control.
- Choose a backend solution location separate from the React source, for example a new `backend/` directory at the repository root or a separate backend repository. Make the choice before scaffolding.
- Create a blank ASP.NET Core Web API solution using the selected SDK.
- Run the empty API locally and confirm its health/OpenAPI page works.
- Add environment-specific configuration without committing credentials.
- Document local setup steps so another developer can reproduce them.

### Deliverables

- Empty API starts locally
- SQL Server connection is available in development
- Environment setup notes
- No passwords, keys or connection credentials committed

### Exit gate

Anyone on the team can clone/open the backend workspace, configure local secrets and start the empty API by following the notes.

---

## 5. Phase 2 — Define the API and Architecture Boundaries

### Goal

Choose a simple structure that is testable and understandable.

### Suggested modular boundaries

Keep the first version as a modular monolith unless scale or team needs justify multiple deployable services:

- **API/Presentation**: HTTP endpoints, authentication setup, request/response validation and OpenAPI
- **Application**: use cases, authorization checks and orchestration
- **Domain**: business concepts and rules
- **Infrastructure**: Entity Framework Core, SQL Server, identity/token integrations, email or payment integrations if approved
- **Tests**: unit, integration and API behavior

These are logical boundaries, not a requirement to create a large number of projects immediately. Start as simply as possible while keeping responsibilities separate.

### Tasks

- Decide namespace, project and folder conventions.
- Decide how API versioning will be handled.
- Decide standard error response format.
- Decide pagination, filtering and sorting conventions for tables.
- Decide time-zone and date/time representation. Store instants consistently and display in the intended local time zone.
- Decide identifier strategy and public identifier exposure.
- Decide how validation errors are returned.
- Decide which operations are audit logged.
- Define OpenAPI as the shared contract source.
- Define how development CORS will work if the frontend and API use different origins.

### Deliverables

- Short architecture note
- API conventions
- Initial OpenAPI document for the first vertical slice

### Exit gate

The team can explain where HTTP concerns, business rules and database access belong.

---

## 6. Phase 3 — Design Domain and Persistence

### Goal

Model the concepts and relationships needed by the approved requirements before building feature endpoints.

### Candidate concepts to discuss

These are concepts to evaluate, not a prescribed schema:

- User/account and role
- Traveller profile
- Operator profile and verification status
- Bus and amenities
- Seat layout and individual seats
- Route and optional stops
- Schedule and dated trip instance
- Trip seat inventory
- Booking and passenger
- Cancellation or trip-change record
- Complaint/issue and resolution history
- Payment/transaction only if approved

### Tasks

- Draw an entity relationship diagram.
- Identify ownership relationships: operator owns bus, route/schedule; traveller owns booking.
- Define required, optional and unique fields.
- Define database constraints that protect integrity.
- Define delete versus deactivate behavior.
- Define how fare changes affect future bookings while confirmed booking prices remain stable (FR-O10).
- Decide how trip instances are created from schedules and operating days.
- Define indexes from expected search/query patterns.
- Define sensitive data classification and retention.
- Review the design against NFR-04 double-booking prevention and NFR-06 atomic changes.

### Deliverables

- Reviewed domain glossary
- ER diagram
- Data dictionary
- Constraint/index notes

### Exit gate

The relationships support the agreed booking flow without relying on UI-only state.

---

## 7. Phase 4 — Authentication, Accounts and Authorization

### Goal

Secure the API before exposing role-specific operations.

### Tasks

- Choose and document authentication mechanism: secure cookie session or bearer token. Evaluate browser deployment and cross-origin requirements.
- Use a maintained ASP.NET Core authentication/identity approach; do not design password storage yourself.
- Ensure passwords are salted and hashed by the chosen identity system (NFR-02).
- Define account roles: Traveller, Operator, Admin.
- Define operator account states: pending verification, active/verified, deactivated, suspended; confirm exact transitions.
- Define login behavior for each state (FR-O02).
- Define how initial Admin access is provisioned safely.
- Add authorization policies for role and resource ownership.
- Make logout invalidate/clear the chosen session appropriately.
- Avoid returning password hashes, secrets or unnecessary personal information.
- Add authentication and authorization tests before building protected modules.

### Deliverables

- Authentication decision and setup
- Account/role lifecycle
- Authorization policy matrix
- Tests for unauthenticated, wrong-role and wrong-owner access

### Exit gate

Protected resources reject anonymous users, wrong roles and users who do not own the requested data.

---

## 8. Phase 5 — Operator Onboarding and Profile

### Requirements

- FR-O01 registration
- FR-O02 restricted login
- FR-O03 logout
- FR-O04 manage profile
- FR-A03 operator verification

### Tasks

- Validate required operator registration fields.
- Persist application as pending verification.
- Provide Admin review and status decision.
- Record who reviewed it and when, if required by policy.
- Block pending/suspended/deactivated operators from protected operating actions.
- Add profile retrieval/update with ownership checks.
- Define credential and contact change verification rules.

### Deliverables

- Tested operator application and profile lifecycle
- Admin verification workflow
- Frontend contract agreed for pending, approved and rejected outcomes

---

## 9. Phase 6 — Buses, Seat Layouts, Routes, Schedules and Fares

### Requirements

- FR-O05 to FR-O10
- FR-A04 and FR-A05

### Recommended order

1. Bus registration and duplicate bus-number prevention
2. Bus list/detail/edit/activate/deactivate
3. Seat layout definition and validation
4. Route create/list/edit/deactivate
5. Schedule assignment and overlap prevention
6. Fare create/update with confirmed-booking price preservation
7. Admin read-only monitoring

### Tasks

- Scope operator reads/writes to their own records.
- Validate bus capacity against layout.
- Agree whether a bus can use different layouts.
- Prevent duplicate seat numbers within a layout.
- Prevent overlapping trips for the same bus (FR-O09).
- Define behavior for deactivation with upcoming bookings (FR-O06).
- Preserve historical fares on existing bookings.
- Test boundary conditions, ownership and constraints.

### Deliverables

- Operator fleet setup lifecycle
- Admin monitoring read models
- Validation and authorization test coverage

---

## 10. Phase 7 — Trips, Search and Seat Availability

### Requirements

- FR-T05 to FR-T09
- FR-O11

### Tasks

- Define how schedules produce bookable dated trips.
- Search by source, destination and journey date.
- Return only trips eligible for booking.
- Include bus details, timings, fare and seat counts needed by the existing result cards.
- Return a trip-specific seat map with available/booked/blocked states.
- Allow an authorized Operator to block/unblock seats according to the agreed policy.
- Decide whether seats are held temporarily during checkout and how holds expire.
- Define concurrency control so two users cannot both reserve one seat.
- Test simultaneous booking attempts, not only sequential requests.

### Deliverables

- Search contract
- Trip detail contract
- Seat availability and operator blocking behavior
- Concurrency test proving the same trip seat cannot be confirmed twice

### Exit gate

NFR-04 is demonstrated by automated tests against the actual database/provider behavior, not only mocked unit tests.

---

## 11. Phase 8 — Passenger Details, Booking, Confirmation and Ticket

### Requirements

- FR-T10 to FR-T12
- FR-T16
- FR-O12 and FR-O13

### Tasks

- Finalize passenger fields and validation.
- Define the booking state lifecycle.
- Make seat reservation and booking creation atomic.
- Freeze the fare/price applied to the confirmed booking.
- Define booking confirmation response fields: booking ID, passengers, bus, trip date, seats, fare and status.
- Implement Traveller booking history and detail retrieval.
- Provide Operator-only booking list and trip passenger list.
- Define ticket retrieval/download format and content.
- Ensure PII is only returned to roles that need it.

### Payment gate

FR-T11 is unresolved. If payment is in scope, finish the payment decision before deciding when a booking becomes confirmed. Define pending, success, failure, retry, duplicate callback and refund behavior with the chosen provider.

### Deliverables

- Tested booking lifecycle
- Confirmation payload
- Booking history/detail behavior
- Ticket behavior
- Payment integration plan only if approved

---

## 12. Phase 9 — Cancellation, Trip Changes and Complaints

### Requirements

- FR-T15
- FR-O14 and FR-O15
- FR-A07 and FR-A08

### Tasks

- Finalize traveller cancellation policy and allowed time window.
- Finalize any fee/refund rules; do not infer them from the UI.
- Define operator trip cancellation/reschedule effects on every affected booking.
- Define traveller notification method and retry behavior.
- Define Admin system-level intervention permissions and audit history.
- Define complaint creation, status changes, resolution notes and close behavior.
- Ensure protected status changes are atomic.
- Test repeated requests and conflicting updates.

### Deliverables

- Approved state-transition diagrams
- Cancellation and trip-change acceptance tests
- Complaint workflow
- Auditability and notification behavior

---

## 13. Phase 10 — Reports and Admin Operations

### Requirements

- FR-A02 to FR-A09
- FR-O16

### Tasks

- Add Admin account management and operator status actions.
- Add platform monitoring queries for buses, routes, schedules, bookings and issues.
- Add system-level booking issue resolution.
- Add report filters by approved date range.
- Add Operator business reports scoped to that operator.
- Add Admin reports with platform-wide counts and activity.
- Define export format and access to generated files.
- Verify large result sets and query performance.

### Deliverables

- Admin operational workflows
- Operator and system reports
- Permission tests for all report scopes

---

## 14. Phase 11 — Quality, Security and Non-Functional Requirements

### Requirements

- NFR-01 through NFR-10

### Testing layers

- Unit tests for business rules
- Integration tests with the real chosen SQL Server-compatible environment
- API tests for status codes and payloads
- Authorization tests for each role/ownership boundary
- Concurrency tests for seat booking and atomic transitions
- Frontend/API end-to-end tests for complete journeys
- Performance tests for the 3-second/95% target
- Backup/restore rehearsal
- Responsive and browser compatibility checks

### Security checklist

- HTTPS in all deployed environments
- Password hashing via maintained identity library
- Secrets stored outside source control
- Input validation and safe error responses
- Authorization enforced server-side
- Rate limiting appropriate to login and sensitive actions
- CORS restricted to known frontend origins
- Audit critical account/booking/administrative changes
- Avoid logging passwords, tokens or unnecessary passenger data
- Review dependency updates and security advisories

### Reliability checklist

- Database transaction boundaries identified
- Unique constraints and indexes reviewed
- Double booking tested under concurrency
- Automated backup schedule configured
- Restore procedure tested
- Health checks and service monitoring in place
- Errors are observable without exposing sensitive internals

### Exit gate

Each NFR has an owner, measurable acceptance check and evidence; do not claim compliance based only on architecture intent.

---

## 15. Phase 12 — Frontend Integration

### Goal

Replace mock data and no-op buttons one feature at a time.

### Tasks

- Agree API base URL configuration for local, test and production environments.
- Keep HTTP calls in a frontend API/service layer rather than scattered through components.
- Define typed request/response shapes from the published API contract.
- Convert uncontrolled forms to stateful/validated forms where submission is required.
- Add loading, empty, success and error states.
- Replace `busResults`, `bookings` and `panelConfigs` mock content gradually.
- Connect authentication and role-sensitive views to actual session data.
- Connect seats to trip-specific inventory and handle conflicts.
- Connect booking confirmation to the actual booking response.
- Implement ticket download based on the agreed format.
- Add end-to-end tests for search-to-book, cancellation and operator management.

### Suggested integration sequence

1. Authentication and profile
2. Operator registration/verification
3. Bus/route/schedule management
4. Search and trip details
5. Seat availability
6. Passenger details and booking
7. Booking history/ticket/cancellation
8. Admin and Operator reports/issues

---

## 16. Phase 13 — Deployment and Operations

### Tasks

- Select hosting for API and SQL Server.
- Configure HTTPS, CORS, environment variables and secret storage.
- Configure database migrations as a controlled deployment step.
- Set up logging, metrics, tracing and alerts.
- Set up backup retention and restoration procedures.
- Define deployment rollback strategy.
- Add health/readiness endpoints.
- Configure CI to build and run tests.
- Confirm NFR-05 availability target can be measured.
- Document incident and credential rotation procedures.

### Deliverables

- Reproducible deployment pipeline
- Production configuration checklist
- Monitoring and recovery runbook

---

## 17. Suggested First-Release Milestones

### Milestone A: Secure foundation

Environment, architecture conventions, authentication, roles and operator verification.

### Milestone B: Supply data

Operator profile, buses, layouts, routes, schedules and fares.

### Milestone C: Discover trips

Trip generation, search, bus details and seat availability.

### Milestone D: Reserve seats

Passenger validation, concurrency-safe booking and confirmation. Payment remains out of scope until explicitly decided.

### Milestone E: Manage trips

Booking history/detail, cancellation rules, operator passenger lists, trip changes and complaints.

### Milestone F: Operate the platform

Admin management, reports, audit, performance, backup and deployment.

---

## 18. Definition of Done for a Feature

A feature is not complete just because an endpoint returns success. Verify:

- Requirement IDs and acceptance criteria are linked
- Input validation is implemented
- Role and ownership checks are implemented
- Database changes are correct and transaction boundaries are deliberate
- Success, empty, invalid, unauthorized, conflict and server-error cases are considered
- Automated tests cover normal and important edge paths
- OpenAPI documentation matches behavior
- Frontend loading/error/success states are connected
- No secrets or sensitive data are exposed
- Logs and audit records are appropriate
- Documentation is updated
