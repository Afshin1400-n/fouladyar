# 🏗️ Steel Fabrication Management Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Zustand](https://img.shields.io/badge/Zustand-5-orange?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A role-based management platform for a steel fabrication company — replacing Excel spreadsheets with a structured web application.**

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

---

## 🎯 The Problem

A steel fabrication company (**Group Kourosh Steel**) tracked its daily operations manually in Excel:

- Customer orders and cutting weights were recorded in scattered spreadsheets
- Weight calculations were error-prone and hard to verify
- Customers had **no visibility** into their order status or invoices
- There was no audit trail — order history was easily lost

**The goal:** Replace manual tracking with a centralized, role-based web platform that both the company's staff and its customers could use.

---

## 💡 The Solution

**Fouladyar** (Persian: فولادیار) is a role-based management platform with two distinct panels:

| Panel | Who uses it | What they can do |
|-------|-------------|------------------|
| **Admin Panel** | Company staff | Manage customers, create orders, register cutting weights, issue invoices, track order lifecycle |
| **Customer Panel** | Clients | View order status, track cutting progress, download invoices |

The platform digitizes the entire workflow: **order creation → weight registration → invoice generation → final confirmation**.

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
> ![Order Creation](./screenshots/order-creation.png)

> **Customer Panel**
> ![Customer Panel](./screenshots/customer-panel.png)

> **Invoice View**
> ![Invoice](./screenshots/invoice.png)

*(Replace these paths with your actual screenshot files)*

---

## 📁 Project Structure
