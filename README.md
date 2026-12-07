<div align="center">

# 🏛️ Casa dos Sonhos — Digital Analytics & Luxury Real Estate Platform

**End-to-End Behavioral Tracking, Structured `dataLayer` Architecture & Technical SEO on Modern Angular SSR**

[![Google Tag Manager](https://img.shields.io/badge/Google_Tag_Manager-246FDB?style=for-the-badge&logo=googletagmanager&logoColor=white)](https://tagmanager.google.com/)
[![Google Analytics 4](https://img.shields.io/badge/Google_Analytics_4-E37400?style=for-the-badge&logo=googleanalytics&logoColor=white)](https://analytics.google.com/)
[![Angular](https://img.shields.io/badge/Angular_Modern-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![SSR](https://img.shields.io/badge/Server--Side_Rendering-000000?style=for-the-badge&logo=node.js&logoColor=white)](https://angular.dev/guide/ssr)

[🌐 Live Demo](https://casadossonhosluxo.com.br) • [📊 Tracking Architecture](#-digital-analytics--tracking-architecture) • [🏗️ System Design](#️-modern-angular-architecture) • [🚀 Quick Start](#-quick-start)

</div>

---

## 🎯 Overview

**Casa dos Sonhos** is a high-end real estate showcase engineered with a **data-first mindset**. Rather than treating web analytics as an afterthought, this platform integrates **Google Tag Manager (GTM)**, **Google Analytics 4 (GA4)**, **first-party visitor persistence**, and **dynamic JSON-LD structured data** directly into a modular **Angular Server-Side Rendering (SSR)** codebase.

Every user interaction—from hero carousel impressions and property list views to high-intent lead submissions—is instrumented through a strongly typed `dataLayer` contract designed for zero data loss across Single-Page Application (SPA) route transitions.

---

## 📊 Digital Analytics & Tracking Architecture

### 1. Event Taxonomy (`dataLayer` Specification)

| Event Name | Trigger Condition | Key Parameters | Business Objective |
| :--- | :--- | :--- | :--- |
| **`hero_slide_view`** | Hero banner slide becomes active/visible | `slide_index`, `slide_title`, `property_id`, `visitor_id` | Measures above-the-fold visual engagement and campaign CTR |
| **`view_item_list`** | Featured properties grid renders in viewport | `item_list_name`, `items[]` (`item_id`, `item_name`, `price`, `location`) | Tracks catalog exposure using GA4 Enhanced Ecommerce schema |
| **`select_item`** | User clicks a property card to view details | `item_list_name`, `item_id`, `item_name`, `price` | Attributes product detail page traffic back to specific UI sections |
| **`view_item`** | Property detail route (`/imoveis/:slug`) loads | `currency`, `value`, `items[]` | Evaluates high-intent property interest and price-tier demand |
| **`generate_lead`** | User submits the property inquiry/contact form | `property_id`, `property_name`, `lead_source`, `visitor_id` | Primary macro-conversion event for marketing attribution |

### 2. First-Party Identity & Attribution
* **90-Day Visitor Persistence (`cds_visitor_id`):** Generates and maintains a deterministic first-party cookie identifier across sessions and SPA navigation, mitigating browser ITP/cookie-window limitations.
* **SPA Route Integrity:** Synchronizes virtual pageviews and state resets cleanly across Angular Router lifecycle events without duplicate firing.
* **Type-Safe Instrumentation:** Dedicated TypeScript interfaces enforce payload consistency before pushing objects to `window.dataLayer`.

### 3. Technical SEO & Machine-Readable Data (`SeoService`)
* **Dynamic Meta & Open Graph Tags:** Server-rendered per route so crawlers and social previews receive complete metadata on the initial HTTP response.
* **Automated JSON-LD Schema:** Injects `RealEstateListing` and `Residence` structured data dynamically per property slug for rich search engine indexing.

---

## 🏗️ Modern Angular Architecture

Built following strict separation of concerns (`core`, `features`, `shared`) to keep business logic, tracking services, and UI decoupled:

```text
src/
├── app/
│   ├── core/
│   │   ├── data/         # Normalized property catalog & multi-variant image resolvers
│   │   ├── models/       # Strongly typed domain & analytics interfaces
│   │   └── services/     # PropertiesService, SeoService (JSON-LD), UiService & Tracking
│   ├── features/
│   │   ├── home/         # Hero, Featured Properties, About, Owners & Contact sections
│   │   └── property/     # Dynamic property detail pages (/imoveis/:slug) & lead capture
│   └── shared/           # Reusable Header, Navbar, Footer & Toast feedback components
├── main.ts               # Client hydration bootstrap
├── main.server.ts        # Server-side rendering bootstrap
└── server.ts             # Express SSR server engine
