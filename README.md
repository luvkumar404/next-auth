# Next.js Authentication Project

This is a Next.js project that demonstrates a complete authentication system with features like user registration, login/logout, profile management, and email verification.

## Features

- User registration with password hashing
- Secure login and logout using JSON Web Tokens (JWT)
- User profile page (view and manage user data)
- Email verification using nodemailer
- Protected routes using middleware
- MongoDB integration using Mongoose
- Modern UI with Tailwind CSS
- User-friendly notifications using react-hot-toast

## Technologies Used

- [Next.js](https://nextjs.org/) - React framework for building server-side rendered and static web applications.
- [MongoDB](https://www.mongodb.com/) - NoSQL database for storing user data.
- [Mongoose](https://mongoosejs.com/) - Object Data Modeling (ODM) library for MongoDB and Node.js.
- [JSON Web Token (JWT)](https://jwt.io/) - For creating secure access tokens.
- [bcryptjs](https://www.npmjs.com/package/bcryptjs) - For hashing user passwords.
- [Nodemailer](https://nodemailer.com/) - For sending emails (e.g., for email verification).
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework for rapid UI development.
- [React Hot Toast](https://react-hot-toast.com/) - For adding beautiful, lightweight, and customizable notifications.

## Getting Started

### Prerequisites

- Node.js and npm (or yarn/pnpm/bun) installed.
- A MongoDB database instance (local or cloud-based).

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  Install the dependencies:

    ```bash
    npm install
    ```

3.  Create a `.env.local` file in the root of the project and add the following environment variables:

    ```
    MONGO_URI=<your_mongodb_connection_string>
    JWT_SECRET=<your_jwt_secret>
    ```

4.  Run the development server:

    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## API Endpoints

The following API endpoints are available:

- `POST /api/users/signup` - Register a new user.
- `POST /api/users/login` - Log in a user and get a JWT token.
- `GET /api/users/logout` - Log out the current user.
- `GET /api/users/me` - Get the profile of the currently logged-in user.
- `POST /api/users/verifyemail` - Verify a user's email address.

## Project Structure

- `src/app/api/` - Contains the backend API routes.
- `src/app/` - Contains the frontend pages.
- `src/dbconfig/` - Contains the database connection configuration.
- `src/helpers/` - Contains helper functions (e.g., for sending emails and handling JWTs).
- `src/models/` - Contains the Mongoose data models.
- `src/middleware.ts` - Contains the middleware for protecting routes.