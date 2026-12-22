# Online Food Ordering System — MCA Sem I Capstone

A full-stack food ordering web application built with React 18 + Vite, Node.js, Express, MongoDB Atlas, Mongoose and JWT authentication.

## Included features

- Responsive customer-facing restaurant menu
- Search and category filtering
- Cart with quantity controls and localStorage persistence
- Customer registration/login using JWT
- Checkout and order placement
- Customer order history and order status
- Admin dashboard: create, update and delete food items; view and update orders
- REST API with validation, centralized error handling, request logger and CORS
- Seed script for demo menu data and admin account

## Technology

- Frontend: React 18, Vite, React Router, plain CSS
- Backend: Node.js, Express, Mongoose
- Database: MongoDB Atlas (or local MongoDB)
- Authentication: JSON Web Token + bcryptjs

## 1. Requirements

- Node.js 20 LTS (or compatible current LTS)
- npm
- Git
- MongoDB Atlas account (or local MongoDB)
- VS Code

## 2. Configure backend

Open a terminal in the project root:

```bash
cd backend
```

Copy `.env.example` to `.env` and edit the values:

```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/food_ordering?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=34@lj.ac.in
ADMIN_PASSWORD=ChangeThisAdmin123!
STUDENT_NAME=Nikunj Nakum
```

Never upload `.env` to GitHub. The `.env.example` file is safe to commit.

Install backend dependencies and seed demo data:

```bash
npm install
npm run seed
npm run dev
```

The API runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

The seed command creates an admin account using `ADMIN_EMAIL` and `ADMIN_PASSWORD`, and inserts demo menu items if the menu is empty. Change the sample admin password before any public deployment.

## 3. Configure frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env` using `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start Vite:

```bash
npm run dev
```

Open the URL shown by Vite, usually `http://localhost:5173`.

## 4. Demo login

The admin account is created by `npm run seed`, using the values in `backend/.env`:

- Email: `34@lj.ac.in`
- Password: the `ADMIN_PASSWORD` value you configured

Do not use the sample password on a live server.

## 5. Main routes

### Frontend
- `/` — home/menu
- `/login` — login
- `/register` — customer registration
- `/cart` — cart and checkout
- `/orders` — signed-in customer's orders
- `/admin` — admin dashboard

### REST API
- `GET /api/health`
- `GET /api/foods`
- `GET /api/foods/:id`
- `POST /api/foods` (admin)
- `PUT /api/foods/:id` (admin)
- `DELETE /api/foods/:id` (admin)
- `GET /api/categories`
- `POST /api/categories` (admin)
- `PUT /api/categories/:id` (admin)
- `DELETE /api/categories/:id` (admin)
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/orders` (customer)
- `GET /api/orders/my` (customer)
- `GET /api/orders` (admin)
- `PATCH /api/orders/:id/status` (admin)
- `GET /api/users` (admin)

## 6. Postman

Import `postman/Online-Food-Ordering-System.postman_collection.json` into Postman. Set `baseUrl` to `http://localhost:5000/api`. After login, copy the returned token into the collection variable `token`.

## 7. Deployment outline

### Backend on Render
- Create a new Web Service connected to your GitHub repository.
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Add environment variables from `backend/.env.example`.
- Set `MONGO_URI` to your Atlas connection string.
- Set `CLIENT_URL` to your deployed Netlify URL.

### Frontend on Netlify
- Build command: `npm run build`
- Publish directory: `frontend/dist` (if repository root is selected)
- Add `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`
- Add a redirect rule so React Router paths resolve to `index.html`. A `frontend/public/_redirects` file is included.

## 8. Academic submission checklist

- Replace/confirm student name and roll number where required by faculty.
- Take your own screenshots while running the application.
- Explain the React components, Express routes, Mongoose models, JWT flow, validation and CORS in viva.
- Commit your work to your own GitHub repository with meaningful commit messages.
- Confirm with faculty whether this PA5 e-Commerce project is accepted as the capstone topic. The syllabus also assigns separate PA2, PA3, PA4 and S9 tasks.

## Notes

This is a ready-to-run academic starter project, not a payment gateway integration. Checkout stores an order in MongoDB; no real money is charged. For real-world use, add payment gateway integration, rate limiting, email verification, stronger audit controls and production security review.
