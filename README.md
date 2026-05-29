# 🎓 EduSphere: AI-Powered Online Learning Platform

A premium, full-stack Educational Technology (EdTech) platform built with the MERN stack. Designed with industry-standard architecture, this platform offers personalized course recommendations, a sleek glassmorphism UI, secure authentication, and an interactive learning dashboard.

## 🚀 Key Features
- **Secure Authentication:** JWT-based stateless authentication with bcrypt password hashing.
- **Smart Recommendation Engine:** Content-based filtering algorithm that matches user skills/interests with course tags to recommend personalized learning paths.
- **Premium UI/UX:** Built with Tailwind CSS v4 featuring glassmorphism, dynamic gradients, and a fully responsive dark mode interface.
- **Interactive Syllabus Directory:** Browse, filter, and discover courses seamlessly.
- **Active Classroom Tracker:** Track lesson progress, stream video content, and take final certification exams.

## 🛠️ Tech Stack
- **Frontend:** React.js, React Router DOM, Vite, Tailwind CSS v4, Axios
- **Backend:** Node.js, Express.js, JSON Web Tokens (JWT), Bcrypt.js
- **Database:** MongoDB (Mongoose ODM)

## 📂 Folder Structure
```text
EduSphere-MERN/
│
├── frontend/                # React (Vite) Frontend UI
│   ├── src/
│   │   ├── components/      # Reusable UI components (Navbar)
│   │   ├── pages/           # App pages (Login, Register, Dashboard, etc.)
│   │   ├── App.jsx          # Main React Router configuration
│   │   └── main.jsx         # React application entry point
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite & Tailwind configuration
│
├── backend/                 # Node.js + Express API Server
│   ├── controllers/         # Core business logic & recommendation engine
│   ├── middleware/          # JWT authentication middleware
│   ├── models/              # Mongoose database schemas
│   ├── routes/              # API endpoints routing
│   ├── server.js            # Node server entry point & DB connection
│   └── package.json         # Backend dependencies
│
├── images/                  # UI showcase screenshots for documentation
└── README.md                # Project documentation
```

## 📸 Project Showcase

<table>
  <tr>
    <td align="center">
      <b>Secure Sign In</b><br>
      <img src="images/SignIn%20page.png" alt="Sign In Page" width="100%">
    </td>
    <td align="center">
      <b>Onboarding / Registration</b><br>
      <img src="images/Create%20ID%20page.png" alt="Register Page" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <b>Learner Dashboard & Recommendations</b><br>
      <img src="images/Learner%20Dashboard%20page.png" alt="Dashboard" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <b>Syllabus Directory / Course Catalog</b><br>
      <img src="images/Syllabus%20Directory%20page.png" alt="Catalog" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center">
      <b>Interactive Video Player</b><br>
      <img src="images/Video%20Player%20page.png" alt="Video Player" width="100%">
    </td>
    <td align="center">
      <b>Final Certification Exam</b><br>
      <img src="images/FINAL%20CERTIFICATION%20EXAM.png" alt="Exam Page" width="100%">
    </td>
  </tr>
  <tr>
    <td align="center" colspan="2">
      <b>Real-time Grading (100% Passed)</b><br>
      <img src="images/Quiz%20passed%20100%25%20page.png" alt="Quiz Passed" width="60%">
    </td>
  </tr>
</table>

## 🏗️ Architecture & Database Modeling
- **Users Collection:** Stores user credentials, hashed passwords, and an array of `skills/interests`.
- **Courses Collection:** Stores course metadata (title, domain, level, tags).
- **Recommendation Logic:** Uses MongoDB `$in` operator to query courses matching the user's registered skills.

## 💻 Installation & Setup

**1. Clone the repository:**
```bash
git clone https://github.com/dalimkumar452-sudo/Online-Learning-Platform.git
```

**2. Backend Setup:**
```bash
cd backend
npm install
# Create a .env file and add PORT=5000, MONGO_URI, and JWT_SECRET
npm run start
```

**3. Frontend Setup:**
```bash
cd frontend
npm install
npm run dev
```

---

## 👨‍💻 Developed By

**Dalim Kumar** *MERN Stack Developer | Software Engineer* [![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/dalimkumar452-sudo)
  