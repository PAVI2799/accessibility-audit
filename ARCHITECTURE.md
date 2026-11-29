# Architecture - Accessibility Audit Project

## Project Structure

accessibility-audit/
├── client/         - Frontend - Homepage UI
├── server/         - Backend - API / Data
├── docs/           - Audit report & Docs
├── tests/          - Accessibility tests
├── ARCHITECTURE.md
└── README.md

## Architecture Tree

User (Keyboard / Screen Reader)
   |
   v
Client (HTML / CSS / JS) - Accessible UI
   |
   v
Server (API) - Data for homepage
   |
   v
Tests - Lighthouse + Axe + Keyboard

## Boundaries

1. Client: Only UI, no direct DB access. Must follow WCAG 2.2 AA.
2. Server: Only data, no UI logic.
3. Docs: Single source for audit evidence.
4. Tests: All changes must pass Lighthouse + Keyboard test.

## Data Flow

1. User opens Homepage in Browser
2. Client requests data from Server
3. Server returns data
4. Client renders with alt text, labels, focus styles
5. Tests verify contrast, alt, keyboard navigation
