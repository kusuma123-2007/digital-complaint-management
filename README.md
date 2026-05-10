# Digital Complaint Management System for Society

A full-stack web application designed for society residents to log, view, and manage complaints.

## Folder Structure

```text
digital-complaint-management/
├── backend/
│   ├── config/
│   │   └── db.js            # MongoDB connection logic
│   ├── controllers/
│   │   ├── authController.js        # Auth functions
│   │   └── complaintController.js   # Complaint functions
│   ├── middleware/
│   │   └── authMiddleware.js        # JWT verify and role check
│   ├── models/
│   │   ├── User.js          # Mongoose schema for users/admins
│   │   └── Complaint.js     # Mongoose schema for complaints
│   ├── routes/
│   │   ├── authRoutes.js         # /api/auth
│   │   └── complaintRoutes.js    # /api/complaints
│   ├── uploads/            # Temporary directory for local image storage
│   ├── .env                # Backend environment variables
│   ├── package.json
│   └── server.js           # API entry point
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Navbar.jsx  # Main navigation
    │   ├── context/
    │   │   └── AuthContext.jsx # Global JWT and authentication state
    │   ├── pages/
    │   │   ├── AdminDashboard.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Login.jsx
    │   │   ├── RaiseComplaint.jsx
    │   │   └── Register.jsx
    │   ├── utils/
    │   │   └── api.js      # Axios instance wrapper
    │   ├── App.jsx         # App router configuration
    │   ├── index.css       # Custom modern global stylesheet
    │   └── main.jsx        # React root injector
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Steps to Run

### 1. Requirements
Ensure you have the following installed on your system:
- **Node.js** (v16+)
- **MongoDB** running locally on default port `27017`

### 2. Start the Backend server
Open a terminal and run the following:
```powershell
cd backend
npm install
npm run dev
```

### 3. Start the Frontend Application
Open a new terminal and run:
```powershell
cd frontend
npm install
npm run dev
```

This will launch Vite on `http://localhost:5173`. 
Open that URL in your browser. Register an account to begin using the system.

### Admin Setup
By default, completing the registration on the UI creates a user with `role: user`. 
To access the Admin views, manually update that user's `role` array in MongoDB (e.g. using MongoDB Compass) to `admin`.
