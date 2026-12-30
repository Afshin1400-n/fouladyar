# 🏗️ Steel Fabrication Management Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Zustand](https://img.shields.io/badge/Zustand-5-orange?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A role-based management platform for a steel fabrication company — replacing phone-based order registration and Excel spreadsheets with a structured web application.**

[🌐 Live Demo](https://fouladyar.vercel.app) · [📸 Screenshots](#-screenshots) · [⚙️ Tech Stack](#-tech-stack) · [🚀 Getting Started](#-getting-started)

</div>

---

## 📖 Table of Contents

- [The Problem](#-the-problem)
- [The Solution](#-the-solution)
- [Key Technical Decisions](#-key-technical-decisions)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Screenshots](#-screenshots)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [What I Learned](#-what-i-learned)
- [License](#-license)

---

## 🎯 The Problem

A steel fabrication company managed its daily operations manually:

- **Phone-based order registration:** Customers had to call the company to register their cutting orders — and often waited on hold for long periods.
- **Scattered spreadsheets:** Order details, cutting weights, and customer information were recorded in separate Excel files.
- **Error-prone weight calculations:** Manual weight entry led to mistakes that were hard to trace and verify.
- **No customer visibility:** Customers had no way to check their order status or invoice history without calling again.
- **No audit trail:** Order history was easily lost or overwritten.

**The goal:** Build a centralized, role-based web platform where customers can **register their own cutting orders online — no phone calls, no waiting on hold** — and track their order status and invoices in real time.

---

## 💡 The Solution

**Fouladyar** (Persian: فولادیار — "Steel Assistant") is a role-based management platform with two distinct panels:

| Panel | Who uses it | What they can do |
|-------|-------------|------------------|
| **Admin Panel** | Company staff | Manage customers, create orders, register cutting weights, issue invoices, track order lifecycle |
| **Customer Panel** | Clients | Register cutting orders online, view order status, track cutting progress, download invoices |

The platform digitizes the entire workflow: **order registration → weight registration → invoice generation → final confirmation**.

---

## 🧠 Key Technical Decisions

These were the non-obvious choices I made and why:

### 1. Next.js App Router + TypeScript
- **Why:** Type safety across the entire data flow (orders, customers, invoices) prevents a whole class of bugs. The App Router's server/client component split keeps the dashboard fast while allowing rich interactivity in forms.

### 2. Zustand for State Management
- **Why:** The order and invoice flows touch many components. Zustand gave me a **single source of truth** with minimal boilerplate — no context provider hell, no prop drilling. It's also easier to test than Redux.

### 3. Axios + JSON Server (dev)
- **Why:** I built against a mock REST API during development so I could iterate on the UI and validation logic independently of the backend. Swapping to a real API is a one-line `baseURL` change.

### 4. Form Validation at the Boundary
- **Why:** Weight entries are the most error-prone part of the workflow. Validating at the form level (before submission) catches bad data early and gives users immediate feedback.

### 5. Persian (RTL) First
- **Why:** The primary users are Persian-speaking. RTL layout and Persian labels aren't an afterthought — they're the default.

---

## ✨ Features

### 🛠️ Admin Panel
- **Customer Management** — Create, edit, and search customers
- **Order Management** — Create orders with cutting specifications
- **Weight Registration** — Register cutting weights per order with validation
- **Invoice Generation** — Auto-calculate totals and generate invoices
- **Order Lifecycle** — Track status from `pending` → `in-progress` → `completed`

### 👤 Customer Panel
- **Self-Service Order Registration** — Customers register cutting orders online, no phone calls
- **Order Tracking** — Real-time status of active orders
- **Invoice History** — View and download past invoices
- **Profile Management** — Update contact information

### 🌐 General
- **Role-Based Access Control** — Admin vs. Customer routes
- **Persian (RTL) UI** — Full right-to-left layout
- **Responsive Design** — Works on desktop and mobile
- **Form Validation** — Prevents invalid entries

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS |
| **State Management** | Zustand |
| **HTTP Client** | Axios |
| **Mock Backend** | JSON Server (dev) |
| **Deployment** | Vercel |

---

## 📸 Screenshots

> **Admin Dashboard**
> ![Admin Dashboard](./screenshots/admin-dashboard.png)

> **Order Creation Flow**
> ![Order Creation](./screenshots/orders.png)

> **Customer Panel**
> ![Customer Panel](./screenshots/customer-dashboard.png)

> **Invoice View**
> ![Invoice](./screenshots/invoices.png)

---

## 📁 Project Structure

fouladyar/
├── app/                    # Next.js App Router pages
│   ├── admin/              # Admin panel routes
│   ├── customer/           # Customer panel routes
│   └── layout.tsx          # Root layout (RTL, Persian)
├── components/             # Reusable UI components
├── lib/                    # API client, stores, utilities
├── public/                 # Static assets
├── screenshots/            # README screenshots
├── db.json                 # JSON Server mock data
├── package.json
└── README.md

---

## 🚀 Getting Started

git clone https://github.com/Afshin1400-n/fouladyar.git
cd fouladyar
npm install
npx json-server --watch db.json --port 3001
npm run dev

Open http://localhost:3000 in your browser.

**Demo credentials:**
- Admin: `admin` / `1234`
- Customer: `1234` / `1234`

---

## 📚 What I Learned

- **State management at scale:** Zustand made it easy to share order/invoice state across many components without prop drilling.
- **TypeScript as a design tool:** Defining the `Order`, `Customer`, and `Invoice` types first made the UI logic much clearer.
- **RTL-first UI:** Building for Persian users forced me to think about layout direction from day one — not as a patch.
- **Validation matters:** The weight registration flow taught me that catching invalid data at the form boundary is cheaper than debugging it later.

---

## 📄 License

MIT — feel free to use this project as a reference.

---

<div align="center">

**Built by [Afshin](https://github.com/Afshin1400-n)**

⭐ If this project helped you, consider giving it a star!

</div>