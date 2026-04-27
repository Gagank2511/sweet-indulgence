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

## Environment Variables

Create a `.env` file in the `backend/` directory with the following configuration:

```env
# Database
DATABASE_URL="file:./dev.db"

# JWT Authentication
JWT_SECRET=your_very_long_and_secure_random_string_here_min_32_chars

# API Configuration
PORT=5001
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

**Important**: Generate a strong `JWT_SECRET` using a random string generator. Never commit `.env` to version control.

## Security Considerations

This prototype implements security best practices for development:

- **Password hashing**: All passwords are hashed with bcrypt (cost factor 12)
- **JWT authentication**: Bearer tokens expire after 24 hours (configurable)
- **Input validation**: Express-validator sanitises all user inputs
- **CORS**: Configured to accept requests from the frontend domain only
- **Error handling**: Stack traces are hidden in production mode

**For production deployment**, additional measures are recommended:

- Enable HTTPS/TLS encryption
- Use environment-specific configurations
- Implement rate limiting on authentication endpoints
- Store JWT tokens in `httpOnly` cookies instead of `localStorage`
- Add CSRF protection middleware
- Regular dependency security audits with `npm audit`

## Troubleshooting

### Backend won't start

- Ensure Node.js 18+ is installed: `node --version`
- Check port 5001 is not in use: `netstat -ano | findstr :5001` (Windows)
- Clear npm cache: `npm cache clean --force`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Frontend build errors

- Delete node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear TypeScript cache: `npx tsc --noEmit`
- Check TypeScript version compatibility

### Database issues

- Reset database: `npx prisma migrate reset` (development only)
- View database: `npx prisma studio`
- Check migrations applied: `npx prisma migrate status`

### JWT/Authentication errors

- Verify `JWT_SECRET` is set in `.env`
- Check token hasn't expired (24-hour expiry)
- Clear browser storage and re-login: `localStorage.clear()`

### CORS errors

- Ensure `FRONTEND_URL` in `.env` matches your frontend URL
- Check backend is running and accessible

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes with clear messages: `git commit -m 'Add feature description'`
4. Push to your branch: `git push origin feature/your-feature`
5. Submit a pull request with a description of changes

**Code standards:**
- Use consistent indentation (2 spaces)
- Follow existing code style and patterns
- Add comments for complex logic
- Run tests before submitting: `npm test`
- Keep commits atomic and focused

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgements

- Built as a BSc Software Development dissertation project at UCEN Manchester
- Supervised by [Supervisor Name] in the academic year 2025–2026
- Special thanks to the open-source community for the excellent tooling and libraries

## Contact & Support

For questions, issues, or feedback regarding this project:

- **Author**: [Your Name]
- **Email**: [your.email@example.com]
- **University**: UCEN Manchester
- **Academic Year**: 2025–2026

**Issue reporting**: Please use the GitHub Issues page to report bugs or request features with detailed descriptions and reproduction steps.
