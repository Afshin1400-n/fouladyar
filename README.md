# فولادیار کوروش | Fouladyar Kourosh

A web-based management system designed to simplify customer management, order tracking, and cutting invoice management for Fouladyar Kourosh Steel Group.

<p align="center">
  <a href="https://fouladyar.vercel.app">
    <strong>🚀 Live Demo</strong>
  </a>
  |
  <a href="https://github.com/Afshin1400-n/fouladyar">
    <strong>GitHub Repository</strong>
  </a>
</p>

---

## 📸 Screenshots

### Homepage
![Homepage](screenshots/home.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### Customer Dashboard
![Customer Dashboard](screenshots/customer-dashboard.png)

### Orders Management
![Orders Management](screenshots/orders.png)

### Cutting Invoices
![Cutting Invoices](screenshots/invoices.png)

---

## 🎬 Demo Preview

A short preview of the application in action:

![Application Demo](screenshots/demo.gif)

---

## 📌 Overview

Fouladyar Kourosh is a responsive web application built to help manage customer accounts, steel orders, invoices, and administrative operations in one centralized platform.

The application provides separate access for customers and administrators, allowing each user to access the features relevant to their role.

## ✨ Features

### Customer Panel
- Customer authentication and login.
- View personal orders and order details.
- Track order status and shipment information.
- View cutting invoices and order history.
- Access personal account information.

### Admin Panel
- Administrator authentication.
- Manage and review customer information.
- View and manage orders.
- Access invoice information.
- Monitor customer and order data.
- Administrative dashboard.

### General Features
- Responsive and modern user interface.
- Persian language and RTL layout.
- Centralized state management.
- API-based data communication.
- Form validation and error handling.

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Zustand | State management |
| Axios | HTTP requests |
| Lucide React | Icons |
| JSON Server | Backend API during development |
| Vercel | Deployment |

## 📁 Project Structure

```text
app/
├── adminDashboard/
├── adminLogin/
├── component/
├── dashboard/
├── invoice/
├── invoice-view/
├── invoices/
├── login/
├── register/
├── store/
│   └── store.tsx
├── globals.css
├── layout.tsx
└── page.tsx
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Afshin1400-n/fouladyar.git
```

### 2. Navigate to the project directory

```bash
cd fouladyar
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Set this variable to the URL of your running backend API.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗 Production Build

```bash
npm run build
```

Start the production server locally:

```bash
npm start
```

## ☁️ Deployment

The application is deployed on Vercel:

**Live Demo:** https://fouladyar.vercel.app

For deployment, configure the required environment variables in your Vercel project settings and make sure the backend API is publicly accessible.

## 🎯 Project Goals

This project was developed to gain practical experience with modern frontend development technologies, including Next.js, TypeScript, Zustand, and API integration.

It demonstrates practical implementation of authentication flows, role-based interfaces, state management, data handling, and responsive UI development.

## 👨‍💻 Developer

**Frontend Developer:** Afshin

- GitHub: [Afshin1400-n](https://github.com/Afshin1400-n)

---

<p align="center">
  Developed with ❤️ using Next.js and TypeScript
</p>
