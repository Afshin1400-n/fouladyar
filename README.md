# فولادیار کوروش | Fouladyar Kourosh

A web-based management system designed to simplify customer management, order tracking, product inventory workflows, and cutting invoices for Fouladyar Kourosh Steel Group.

**Live Demo:** [View Live Demo](YOUR_VERCEL_DEPLOYMENT_URL)

**GitHub Repository:** [Afshin1400-n/fouladyar](https://github.com/Afshin1400-n/fouladyar)

---

## Overview

Fouladyar Kourosh is a responsive web application built to help manage customer accounts, steel orders, invoices, and administrative operations in one centralized platform.

The application provides separate access for customers and administrators, allowing each user to access the features relevant to their role.

## Features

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

## Tech Stack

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

## Project Structure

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

## Getting Started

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

Set the API URL to your backend server address.

### 5. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

To create an optimized production build:

```bash
npm run build
```

To run the production application locally:

```bash
npm start
```

## Deployment

This project is deployed using [Vercel](https://fouladyar.vercel.app.com/).

For deployment, configure the required environment variables in your Vercel project settings.

## Project Goals

This project was developed to build practical experience with modern frontend development technologies, including Next.js, TypeScript, Zustand, and API integration.

It demonstrates practical implementation of authentication flows, role-based interfaces, state management, data handling, and responsive UI development.

## Developer

**Frontend Developer:** Afshin

- GitHub: [Afshin1400-n](https://github.com/Afshin1400-n)

---

<p align="center">
  Developed with ❤️ using Next.js and TypeScript
</p>