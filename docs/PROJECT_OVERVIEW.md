# PROJECT_OVERVIEW.md

## 1. Business Overview

**Product Name**: Glamup With Rumsha
**Business Type**: Independent makeup artist (mobile / on-location service; no physical studio, salon, shop, or commercial premises. Artist travels to customer's requested location.)
**Scope**: Single-artist MVP with business-centric architecture ready for future multi-business SaaS expansion.

### 1.1 Business Identity

Glamup With Rumsha is the artist's existing Instagram identity. The platform establishes a professional online presence while preserving the artist's authentic brand.

### 1.2 Core Business Rules

| ID | Rule |
|---|---|
| BR-1 | Single independent makeup artist; mobile/on-location service; no physical studio, salon, or commercial premises. Artist travels to customer's requested location. |
| BR-2 | Public website + private artist dashboard |
| BR-3 | Guest booking without registration |
| BR-4 | Artist manually reviews every booking; no auto-confirm |
| BR-5 | Advance payment mandatory for every confirmed booking |
| BR-6 | Artist sets advance amount per quotation (>0, ≤ quoted total) |
| BR-7 | Artist sets individual payment deadline per quotation (no global default) |
| BR-8 | Booking confirmed ONLY after artist verifies advance receipt |
| BR-9 | Customer screenshots/transaction references are NOT proof of payment |
| BR-10 | Balance tracked separately; collected before service |
| BR-11 | UPI-first MVP: verified UPI QR + UPI ID; Google Pay/PhonePe as supported apps |
| BR-12 | Money transfers directly to artist's verified UPI; app never holds funds |
| BR-13 | App never requests/stores UPI PIN, OTP, passwords, card details |
| BR-14 | Manual verification: artist checks Google Pay/bank app → marks verified in dashboard |
| BR-15 | Razorpay = future optional learning milestone only |
| BR-16 | Booking statuses: requested → quoted → awaiting_advance → payment_verification → confirmed \| rejected \| cancelled \| expired \| completed |
| BR-17 | Payment statuses separate: pending \| submitted \| paid \| failed \| refunded \| partially_refunded |
| BR-18 | Business-centric architecture ready for multi-business SaaS |

## 2. Functional Requirements

### 2.1 Public Website

| Page | Purpose |
|---|---|
| Homepage | Hero, services preview, portfolio teaser, CTA |
| About the Artist | Artist bio, experience, philosophy |
| Makeup Services | Service catalog with descriptions |
| Service Pricing | Clear pricing tiers |
| Portfolio Gallery | Makeup transformations (published, consent-gated) |
| Booking Page | Guest appointment request form |
| Contact Page | WhatsApp, Instagram, email |

### 2.2 Guest Booking System

- Customers submit appointment requests without account creation
- Form fields: full name, phone, email (optional), service, event date, preferred time, location, service mode, people count, additional requirements, inspiration image (optional)
- Booking saved with `requested` status
- Artist receives notification
- Artist reviews, prepares quotation, or rejects
- Customer pays advance via UPI
- Customer submits transaction reference
- Artist verifies payment
- Booking becomes `confirmed` only after verification

### 2.3 Artist Admin Dashboard

| Section | Purpose |
|---|---|
| Overview | Business metrics, pending bookings |
| Booking Management | List, filter, approve/reject bookings |
| Appointment Calendar | Calendar view of confirmed appointments |
| Customer Management | Customer profiles, booking history, notes |
| Service Management | CRUD services, pricing, durations |
| Portfolio Management | Upload, edit, categorize, publish/unpublish |
| Payment Tracking | Advance received, balance due, payment history |
| Business Settings | Contact details, working hours, blocked dates, travel fees, UPI details |

### 2.4 Customer Management

- Auto-created on first booking
- Stores: name, phone (E.164), email, notes, booking history, payment history
- No customer registration required

### 2.5 Portfolio Management

- Upload, edit, delete, categorize images
- Categories: Bridal, Engagement, Reception, Party, Editorial, HD Makeup
- Publish/unpublish entries
- Display order control
- Photo consent required before publishing customer photographs

### 2.6 Payment Management (MVP)

- Manual payment tracking
- Track: booking amount, advance payment, remaining balance, payment status, payment method, transaction reference
- Razorpay integration as future optional milestone

## 3. Technical Constraints

| Constraint | Value |
|---|---|
| Framework | Next.js 16 App Router |
| Language | TypeScript (strict) |
| Database | PostgreSQL via Supabase |
| Auth | Supabase Auth (SSR, cookie-based) |
| Deployment | Vercel |
| Version Control | Git + GitHub |

## 4. Assumptions

- The artist is comfortable using Supabase Auth
- WhatsApp integration uses click-to-chat deep links for MVP
- Business timezone is Asia/Kolkata
- Currency is INR for MVP
- Responsive design targets mobile-first

## 5. Open Decisions

None. All business requirements are finalized.