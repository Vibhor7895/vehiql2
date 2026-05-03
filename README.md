# Vehiql

Vehiql is an AI-assisted car marketplace built with Next.js. It combines public car browsing, authenticated user actions, and an admin back office for managing vehicle listings, dealership settings, and test drive bookings.

## Overview

The app is organized around three main experiences:

- Public browsing for discovering featured cars, filtering inventory, and exploring vehicle details.
- Authenticated user flows for saving cars, reserving vehicles, and booking test drives.
- Admin tooling for adding cars, managing listings, reviewing bookings, and updating dealership settings.

The codebase also integrates AI-assisted image analysis for car data extraction, Supabase storage for vehicle images, Clerk authentication, Prisma for database access, and ArcJet for request protection.

## Features

- AI-powered home search and featured inventory discovery.
- Full car listing browser with filters by make, body type, price, year, mileage, fuel type, and more.
- Individual car detail pages with supporting actions and EMI calculation.
- Saved cars and reservations for signed-in users.
- Test drive booking flow with date and time selection.
- Admin dashboard for overview metrics and operational management.
- Admin car management, including create, update, and delete flows.
- Dealership settings and working-hours configuration.
- Waitlist page for user interest capture.
- Route protection and bot mitigation through Clerk middleware and ArcJet.

## Tech Stack

- Next.js 16 with the App Router
- React 19
- Prisma with PostgreSQL
- Clerk for authentication and authorization
- Supabase for image storage and server-side client access
- ArcJet for security and bot protection
- Tailwind CSS v4 and Radix UI components
- Google Gemini API for AI-assisted extraction and enrichment

## Project Structure

- `app/` - routed UI, layouts, and pages
- `actions/` - server actions and data mutations
- `components/` - reusable UI and feature components
- `hooks/` - shared React hooks
- `lib/` - database, auth, storage, and utility helpers
- `prisma/` - Prisma schema and migrations
- `public/` - static assets such as car imagery and brand files

Key routes include:

- `/` - landing page and featured inventory
- `/cars` - searchable car catalog
- `/cars/[id]` - car details
- `/saved-cars` - saved vehicles for signed-in users
- `/reservations` - user reservations
- `/test-drive/[id]` - test drive booking flow
- `/admin` - admin dashboard
- `/admin/cars` - car management
- `/admin/cars/create` - add new car listing
- `/admin/settings` - dealership settings
- `/admin/test-drives` - manage test drive bookings
- `/sign-in` and `/sign-up` - Clerk auth pages
- `/waitlist` - waitlist form

## Getting Started

### Prerequisites

- Node.js 20 or newer
- A PostgreSQL database
- Clerk application credentials
- Supabase project credentials
- Gemini API key
- ArcJet key

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root and configure the following values:

```bash
DATABASE_URL=
DIRECT_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=
ARCJET_KEY=
GEMINI_API_KEY=
```

If your Clerk setup requires explicit local values, add the standard Clerk variables used by your project as well.

### Database Setup

Apply the Prisma schema to your database and generate the client:

```bash
npx prisma migrate dev
npx prisma generate
```

If you are starting from scratch and want to load seed data, run your project-specific seed workflow after migrations.

### Run the App

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - run the production server
- `npm run lint` - run ESLint

## Data Model

The Prisma schema models the core dealership domain:

- `User` - authenticated user profile linked to Clerk
- `Car` - inventory records for vehicles
- `UserSavedCar` - user-to-car saved relationships
- `TestDriveBooking` - scheduled test drive appointments
- `DealershipInfo` - dealership contact and branding details
- `WorkingHour` - weekly operating hours

The schema also includes enums for roles, car status, booking status, and day-of-week values.

## Security and Access Control

- Clerk handles sign-in, sign-up, and user session management.
- The middleware in `proxy.js` protects admin, saved car, and reservation routes.
- ArcJet adds bot detection and request shielding.
- Server actions validate authentication before mutating protected data.

## Storage and AI

- Car images are stored in Supabase storage under the `car-images` bucket.
- The app uses Gemini to extract or enrich car details from uploaded images.
- Public image URLs are built from the configured Supabase base URL.

## Deployment

The app is ready to deploy as a standard Next.js application. Make sure your production environment includes all required database, Clerk, Supabase, ArcJet, and Gemini variables before building.

## Notes

- The landing page, car browsing, and booking flows are server-component driven where possible.
- Admin forms and car workflows rely heavily on server actions in `actions/`.
- If you add new protected routes, update the matcher in `proxy.js` so access rules stay aligned with the UI.
