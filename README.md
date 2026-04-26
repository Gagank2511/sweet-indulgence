# Sweet Indulgence 🍰

A full-stack e-commerce web application for a dessert shop, built as a BSc Software Development dissertation project at UCEN Manchester (2025–2026).

## Overview

Sweet Indulgence demonstrates how a React-based full-stack architecture can support the rapid development of an interactive, accessible and secure e-commerce prototype. The system supports customer browsing, authentication, cart management, checkout and an owner-facing management dashboard.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Material UI, Zustand, React Router |
| Backend | Node.js, Express, Prisma ORM |
| Database | SQLite (development) |
| Auth | JWT (jsonwebtoken), bcrypt (cost 12) |
| Validation | express-validator |
| Testing | Jest, Supertest |

## Prerequisites

- Node.js 18+
- npm 9+

## Getting Started

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and set a strong JWT_SECRET value
npx prisma migrate dev
npx prisma db seed
npm run dev
```

The API will start at `http://localhost:5001`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The application will open at `http://localhost:3000`

### 3. Run Tests

```bash
cd backend
npm test
```

## API Reference

### Authentication

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/register` | None | Register new customer account |
| POST | `/api/auth/login` | None | Login and receive JWT |
| GET | `/api/auth/me` | Bearer token | Get current user profile |

### Products

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/api/products` | None | List products (paginated, filterable) |
| GET | `/api/products/:id` | None | Single product detail |
| GET | `/api/products/categories` | None | List all categories |
| GET | `/api/products/featured` | None | Featured/bestseller products |

### Cart

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/api/cart` | Customer | Get cart items |
| POST | `/api/cart` | Customer | Add item to cart |
| PUT | `/api/cart/:id` | Customer | Update item quantity |
| DELETE | `/api/cart/:id` | Customer | Remove item from cart |
| DELETE | `/api/cart` | Customer | Clear cart |

### Orders

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/orders` | Customer | Place order from cart |
| GET | `/api/orders` | Customer | Get order history |
| GET | `/api/orders/:id` | Customer | Single order detail |

### Owner Dashboard

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| GET | `/api/owner/dashboard` | Owner | Dashboard stats |
| GET | `/api/owner/products` | Owner | All products (admin view) |
| POST | `/api/owner/products` | Owner | Create product |
| PUT | `/api/owner/products/:id` | Owner | Update product |
| DELETE | `/api/owner/products/:id` | Owner | Deactivate product |
| GET | `/api/owner/orders` | Owner | All orders |
| PUT | `/api/owner/orders/:id/status` | Owner | Update order status |
| GET | `/api/owner/customers` | Owner | Customer list |

## Default Owner Account

After running the seed script, an owner account is created:

```
Email: owner@sweetindulgence.com
Password: Owner123!
```

> ⚠️ Change this password immediately in any non-development environment.

## Known Limitations

This is a prototype system with the following production gaps acknowledged in the dissertation:

- **Database**: SQLite is used for development. PostgreSQL is recommended for production.
- **Token storage**: JWT is stored in `localStorage`. `httpOnly` cookies are recommended for production.
- **Payment**: No live payment gateway integration (Stripe/PayPal not implemented).
- **Password reset**: The forgot-password UI flow is present but the backend email service is not implemented.
- **Frontend tests**: No automated frontend tests (React Testing Library not configured).
- **Deployment**: No Docker, CI/CD pipeline, or cloud deployment configuration.

## Project Structure

```
sweet-indulgence/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.js            # Seed data
│   ├── src/
│   │   ├── app.js             # Express app (routes, middleware)
│   │   ├── server.js          # HTTP server entry point
│   │   ├── controllers/       # Route handlers
│   │   ├── middleware/        # Auth, error handling, rate limiting
│   │   ├── routes/            # Route definitions with validation
│   │   └── lib/
│   │       └── prisma.js      # Shared Prisma singleton
│   └── tests/                 # Jest + Supertest test suites
└── frontend/
    └── src/
        ├── components/        # Reusable UI components
        ├── pages/             # Route-level page components
        ├── services/          # API service layer
        ├── store/             # Zustand state management
        └── types/             # TypeScript type definitions
```
