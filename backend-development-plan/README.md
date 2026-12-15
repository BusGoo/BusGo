# BusGo Backend Development Plan

This folder is a practical, beginner-oriented plan for building the backend for BusGoReservationSystem with C#, ASP.NET Core Web API, Entity Framework Core and SQL Server.

**It contains planning documentation only. It does not contain backend implementation code.**

## Read in this order

1. `BACKEND_DEVELOPMENT_PLAN.md` — the end-to-end roadmap and phase gates
2. `REQUIREMENTS_AND_FRONTEND_TRACEABILITY.md` — what each requirement needs from the backend
3. `DECISIONS_AND_START_CHECKLIST.md` — questions to settle and a checklist to use while working
4. `BACKEND_DEVELOPMENT_PLAN.pdf` — print-friendly copy of the main roadmap

## Scope and known constraints

- The existing React app is a prototype with mock data and no API calls.
- The requirements document is `UnderstandingProjectRequirementsStage1.docx`.
- Payment and its relationship to booking/cancellation are explicitly undecided in FR-T11.
- Do not assume payment provider, refund rules, cancellation rules, business validation rules, or status transitions without agreement.
- This plan assumes a modular ASP.NET Core API and SQL Server, but leaves business decisions open.

## Suggested first action

Before creating implementation files, complete Phase 0 of the roadmap and write down the decisions in `DECISIONS_AND_START_CHECKLIST.md`.
