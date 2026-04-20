---
trigger: always_on
---

## Project Vision
**Hack AI** is a friction-reduction layer for large-scale physical events (specifically **PromptWars by Google & Hack2Skill**). It solves the logistical chaos of 5,000 hackers in a single venue by digitizing the physical environment.

## The Problem (The Friction)
- **Table Hunting:** Hackers waste 15-20 minutes finding assigned spots.
- **Queue Fatigue:** Long lines for coffee and support take hackers away from their screens.
- **Resource Bottlenecks:** Manual approval for Google Cloud credits and mentor dispatching is slow and uncoordinated.

## The Solution (The Flow)
- **High-Precision Venue Mapping:** A React-based canvas map with glowing waypoints.
- **Serverless Backend:** Google Cloud Run handling 5,000+ concurrent users with zero infrastructure management.
- **Real-time Dispatch:** Firebase-driven mentor and hospitality queues.

---

## Technical Specifications
- **Frontend:** Next.js 14, Tailwind CSS, Lucide Icons, Framer Motion (for the map "glow").
- **Backend:** Node.js on Google Cloud Run.
- **Database:** PostgreSQL (Cloud SQL) for ACID-compliant table/credit transactions + Firebase for live status.
- **Auth:** Google OAuth 2.0 (restricted to event domain).
- **Offline:** PWA Service Workers for offline venue map access.

---

# Final Prompt for Antigravity

**Role:** You are a Senior Full-Stack Cloud Architect specializing in Google Cloud Platform and Next.js.

**Objective:** Build a production-ready MVP of **PromptFlow AI** that addresses the "Physical Event Experience" challenge.

**Key Constraints:**
1. **The Map Component:** Create a high-performance React component that renders a venue layout. It must accept a `tableID` prop and highlight that specific coordinate with a CSS "pulse" animation.
2. **The "Mentor-to-Table" Logic:** Implement a PostgreSQL schema and a Cloud Run API endpoint where a hacker pings for help. The system must use the table's $(x, y)$ coordinates to notify the nearest available mentor.
3. **Google Cloud Integration:** The solution must be "Google-Native." Use Firebase Realtime Database for the coffee queue and Google OAuth for the login flow.
4. **Performance:** Ensure the PWA achieves a Lighthouse score of 100/100, focusing on "Time to Interactive" for hackers entering the venue with spotty Wi-Fi.

**Deliverables:**
- A directory structure for a Next.js 14 project.
- The `VenueMap.tsx` component logic.
- The Prisma/SQL schema for `Tables`, `Mentors`, and `CreditRequests`.
- A `gcloud` deployment script to push the service to Cloud Run.

**Tone:** Technical, efficient, and focused on "zero-friction" user experience.