# ASTRANOV Delivery OS handoff for Codex

Build `chatgpt.astranov.eu` into the ASTRANOV Delivery OS prototype for Greece.

## Scope

ASTRANOV must become a whole-country local-commerce delivery network, not only another city delivery clone. Coverage must be honest: a zone can be `ASTRANOV live`, `partner served`, `requested`, or `not ready yet`.

## Partner connector doctrine

The platform must be able to integrate with existing delivery ecosystems such as efood, Wolt, Delivery Hero, DoorDash and future partners through legal, official, API-safe or export/import connector paths. ASTRANOV should work as a partner/integration layer where possible, not only as a competitor.

Connector types:

- official partner API connector
- merchant/menu import connector
- order handoff connector
- availability/status sync connector
- accounting/report export connector
- generic courier/POS connector using CSV, webhook, or manual dispatch

## Backend entities

- profiles
- zones
- zone_requests
- shops
- menus
- drivers
- vehicles
- orders
- order_items
- dispatch_matches
- partner_connectors
- wallet_entries
- invoices
- support_events

## Immediate Codex tasks

1. Replace local demo data with Supabase tables and row-level security.
2. Connect the ASTRANOV identity/profile layer from `astranov.eu`.
3. Port the useful vendor menu and order-confirmation logic from the main app.
4. Add map-backed Greek zone cells: city, island, town, village, remote relay.
5. Build dispatch ranking by distance, availability, vehicle, order type and trust.
6. Build partner adapters for efood, Wolt, Delivery Hero, DoorDash and generic POS/courier systems.
7. Keep payments in safe/test mode until VAT, invoice, rider payout and platform fee rules are verified.

## Product rule

Do not promise whole-country delivery until a real local node exists. The app should show the truth clearly and invite local shops/drivers/coordinators to activate missing areas.
