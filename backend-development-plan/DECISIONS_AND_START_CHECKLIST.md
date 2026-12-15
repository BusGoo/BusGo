# Decisions and Start Checklist

Use this file as a working checklist. Check an item only after making and recording the decision.

## A. Product Decisions

- [ ] Payment is in scope for the first release: yes / no / undecided
- [ ] If payment is in scope, provider and integration owner are selected
- [ ] Booking confirmation point is defined
- [ ] Seat hold behavior and expiry are defined
- [ ] Traveller cancellation window is defined
- [ ] Refund and cancellation fee behavior is defined
- [ ] Operator trip cancellation/reschedule behavior is defined
- [ ] Passenger fields and validation are approved
- [ ] Ticket format and delivery/download behavior are approved
- [ ] Admin account creation and recovery process are defined
- [ ] Operator verification evidence and rejection process are defined
- [ ] User and operator deactivation consequences are defined
- [ ] Complaint statuses and resolution process are defined

## B. Technical Decisions

- [ ] .NET SDK/LTS version verified against deployment target
- [ ] SQL Server version and hosting chosen
- [ ] Backend location chosen: monorepo folder or separate repository
- [ ] Authentication mechanism chosen: secure cookie or bearer token
- [ ] Frontend/API origin and CORS strategy defined
- [ ] API versioning strategy selected
- [ ] API error response convention selected
- [ ] Pagination/filtering conventions selected
- [ ] Date/time and time-zone policy selected
- [ ] Logging, audit and personal-data policy defined
- [ ] Secret storage and local development configuration defined
- [ ] Deployment and migration strategy defined

## C. Before Coding Each Feature

- [ ] Requirement IDs identified
- [ ] Acceptance criteria written
- [ ] Request/response contract reviewed
- [ ] Validation rules agreed
- [ ] Authorization/ownership rules agreed
- [ ] Database changes reviewed
- [ ] Failure and conflict cases listed
- [ ] Tests identified
- [ ] Frontend page to integrate identified

## D. First Backend Session Checklist

1. Read `BACKEND_DEVELOPMENT_PLAN.md` and the requirements traceability file.
2. Resolve at least the payment and cancellation scope questions with the product owner.
3. Verify the supported .NET SDK and SQL Server environment.
4. Decide backend repository/folder placement.
5. Create only an empty ASP.NET Core Web API solution.
6. Run it locally and verify its OpenAPI/health response.
7. Commit the reproducible setup notes and empty solution baseline.
8. Begin architecture and API convention decisions before implementing business features.

## E. Current Risks

| Risk | Why it matters | Mitigation |
|---|---|---|
| Payment is undecided | Changes booking lifecycle and confirmation | Decide before booking implementation |
| Cancellation/refund rules absent | Cannot safely define status/refund behavior | Obtain approved policy |
| Frontend values are mock data | Can be mistaken for business truth | Validate every rule with requirement owner |
| Seat map state is local | Cannot prevent concurrent double-booking | Design database-backed concurrency control |
| Frontend has no API layer | Integration touches existing components | Integrate in vertical slices with typed contracts |
| Operator/admin controls are mostly decorative | UI labels imply capability that is not implemented | Add actual API behavior and role tests |

## F. Progress Log

| Date | Phase | Decision or work completed | Open questions |
|---|---|---|---|
|  |  |  |  |
