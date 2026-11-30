# Wanderlust – Full-Stack Property Rental Platform

Wanderlust is a full-stack property rental web application inspired by platforms like Airbnb. It allows users to explore property listings, create and manage their own listings, and share reviews. The application includes user authentication, authorization, image uploads, search and filtering, and interactive maps.

## 🚀 Live Demo

**Live Application:** https://major-project-fqsc.onrender.com/listings

## ✨ Features

- **User Authentication:** Secure user registration and login using Passport.js.
- **Session Management:** Session-based authentication using cookies.
- **Authorization:** Ownership-based access control to protect listings and reviews.
- **Property Listings:** Create, view, update, and delete property listings.
- **Reviews & Ratings:** Users can add and delete reviews for properties.
- **Image Uploads:** Upload and manage property images.
- **Search & Filtering:** Find properties using search and filtering functionality.
- **Interactive Maps:** Mapbox integration with geocoding to display property locations.
- **Server-side Validation:** Validate user input to maintain data integrity.
- **Responsive UI:** User-friendly interface built with EJS, Bootstrap, HTML, and CSS.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript, Bootstrap, EJS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | Passport.js |
| Mapping | Mapbox |
| Deployment | Render |
| Database Hosting | MongoDB Atlas |
| Version Control | Git, GitHub |

## 🏗️ Application Architecture

Wanderlust follows the **MVC (Model-View-Controller)** architectural pattern.

- **Model:** Mongoose schemas manage application data, including users, listings, and reviews.
- **View:** EJS templates render dynamic pages and user interfaces.
- **Controller:** Express routes and application logic handle incoming requests and business operations.
- **Middleware:** Authentication, authorization, validation, and error-handling middleware protect application routes.

## 📂 Project Structure

```text
Wanderlust/
│
├── controllers/       # Application business logic
├── init/              # Database initialization and sample data
├── models/            # Mongoose schemas
├── public/            # Static assets (CSS, JavaScript, images)
├── routes/            # Express application routes
├── utils/             # Utility functions and error handling
├── views/             # EJS templates
│
├── middleware.js      # Custom middleware
├── schema.js          # Server-side validation schemas
├── app.js             # Main application entry point
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Wanderlust
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the root directory and configure the environment variables required by your application.

```env
MONGODB_URI=your_mongodb_atlas_connection_string
SESSION_SECRET=your_session_secret
MAPBOX_TOKEN=your_mapbox_access_token
```

Use the exact environment variable names expected by your application. Add any additional credentials required by your image-upload or other services.

**4. Start the application**

```bash
node app.js
```

If your project uses a different start script, use the corresponding command from `package.json`.

**5. Open in browser**

```text
http://localhost:8080
```

## ☁️ Deployment

The application is deployed on **Render**, with **MongoDB Atlas** used for cloud database hosting.

Deployment configuration includes:
- Hosting the Node.js and Express application on Render.
- Connecting the application to MongoDB Atlas.
- Configuring environment variables through the Render dashboard.
- Using GitHub for source control and deployment updates.

## 🔐 Security & Validation

- Passport.js authentication for user login and registration.
- Session-based authentication using cookies.
- Password hashing for secure credential storage.
- Ownership-based authorization for protected resources.
- Server-side validation for listings and reviews.
- Centralized error handling and protected application routes.

## 👨‍💻 Author

**Yash Gupta**

MCA Student | Full Stack Developer

- GitHub: https://github.com/Yashguptaa5
- LinkedIn: https://www.linkedin.com/in/yash-gupta-5a8ab1242/

---

⭐ If you find this project interesting, consider giving it a star!
