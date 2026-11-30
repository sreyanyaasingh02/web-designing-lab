# Experiment 9 – User Authentication

## Aim
To implement secure user registration, login and logout functionality using Node.js, Express.js, MongoDB, bcryptjs and JSON Web Token (JWT).

## Technologies Used
- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token
- VS Code

## Project Structure

```text
Experiment9- User Authentication/
│
├── config/
│   └── db.js
├── models/
│   └── User.js
├── routes/
│   └── authRoutes.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env
└── README.md
```

## Features
1. User registration.
2. Password hashing using bcryptjs.
3. User login with password verification.
4. JWT token generation after successful login.
5. Logout functionality.
6. Responsive authentication interface.

## Installation and Setup

1. Install Node.js and MongoDB.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Configure the `.env` file:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/userAuth
JWT_SECRET=your_secret_key
```

5. Start MongoDB.
6. Start the application:

```bash
npm run dev
```

7. Open the application in your browser:

```text
http://localhost:5001/
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |
| POST | /api/auth/logout | Logout response |

## Conclusion

Successfully implemented a user authentication system using Node.js, Express.js and MongoDB with password hashing and JWT-based login authentication.