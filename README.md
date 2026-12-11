# Support Ticket Management System

A full-stack Support Ticket Management System built using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application allows users to log in, create and manage customer support tickets, update ticket statuses, and view ticket information through a dashboard.

## Features

### Authentication
- User login with email and password.
- JWT-based authentication.
- Protected ticket APIs.
- Protected frontend routes.
- Logout functionality.

### Ticket Management
- Create new support tickets.
- View all tickets.
- View individual ticket details.
- Update ticket status.
- Delete tickets.
- Filter tickets by status.
- Ticket priority: Low, Medium, High.
- Default ticket status: Open.

### Dashboard
- Display total tickets.
- Display Open tickets.
- Display In Progress tickets.
- Display Resolved tickets.
- Display ticket information and creation date.

### Other Features
- MongoDB database integration.
- Loading states.
- API error handling.
- Responsive user interface.
- Automatic Created At and Updated At timestamps.

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router DOM
- Axios
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
support-ticket-management/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── index.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/eshvari-kanathe/support-ticket-management.git
```

Navigate into the project:

```bash
cd support-ticket-management
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder using `.env.example` as a template.

Configure these environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
TEST_USER_NAME=Support User
TEST_USER_EMAIL=support@example.com
TEST_USER_PASSWORD=your_test_password
```

Use your own MongoDB connection string and secure JWT secret.

### 3. Create the Default Test User

Run:

```bash
npm run seed
```

This creates the default test user in MongoDB if the configured email does not already exist.

### 4. Start the Backend

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 5. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the Vite URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Login

Use the test user credentials configured in the backend `.env` file.

- Email: Your configured TEST_USER_EMAIL
- Password: Your configured TEST_USER_PASSWORD

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | User login |

### Tickets

All ticket endpoints require a valid JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tickets` | Create a ticket |
| GET | `/api/tickets` | Get all tickets |
| GET | `/api/tickets/:id` | Get ticket by ID |
| PUT | `/api/tickets/:id` | Update ticket |
| DELETE | `/api/tickets/:id` | Delete ticket |

## MongoDB Models

### User Model
- Name
- Email
- Password (hashed)

### Ticket Model
- Customer Name
- Customer Email
- Subject
- Description
- Priority
- Status
- User
- Created At
- Updated At

Mongoose timestamps automatically maintain `createdAt` and `updatedAt`.

## Application Execution Instructions

1. Start MongoDB or ensure your MongoDB Atlas database is accessible.
2. Configure the backend `.env` file.
3. Run the backend seed command.
4. Start the backend server.
5. Start the React frontend in a separate terminal.
6. Open the frontend in your browser.
7. Log in using the configured test user credentials.
8. Create, view, update, filter, and delete support tickets.

## Security

- Passwords are hashed using bcryptjs.
- JWT authentication protects ticket APIs.
- Ticket access is restricted to the authenticated user.
- Environment credentials are excluded from source control.

## Author

Support Ticket Management System – MERN Stack Project.