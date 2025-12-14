# 🍬 Sweet Shop Management System (TDD Kata)

A **full-stack Sweet Shop Management System** built as part of a **Test-Driven Development (TDD) Kata**. This project demonstrates backend API design, authentication, database integration, frontend development, automated testing, clean coding practices, and responsible AI usage.

---

## 📌 Project Overview

The Sweet Shop Management System allows users to:

* Register and log in securely
* View available sweets
* Search sweets by name, category, or price range
* Purchase sweets (inventory updates automatically)

Admin users can additionally:

* Add new sweets
* Update sweet details
* Delete sweets
* Restock inventory

The system is designed with **scalability**, **security**, and **maintainability** in mind and follows **RESTful API principles**.

---

## 🛠️ Tech Stack

### Backend

* **Node.js** with **Express.js**
* **MongoDB** (via Mongoose)
* **JWT (JSON Web Tokens)** for authentication
* **bcryptjs** for password hashing
* **Jest & Supertest** for testing (TDD)

### Frontend

* **React (Vite)**
* **Tailwind CSS** for modern UI
* **Axios** for API communication

### Tools & Workflow

* Git & GitHub
* Postman (API testing)
* VS Code

---

## 🔐 Authentication & Authorization

* Users can **register** and **log in**
* JWT-based authentication secures protected routes
* Role-based access:

  * **User** → View & purchase sweets
  * **Admin** → Full CRUD + restock & delete

---

## 📡 API Endpoints

### Auth

* `POST /api/auth/register` – Register a new user
* `POST /api/auth/login` – Login user

### Sweets (Protected)

* `POST /api/sweets` – Add a new sweet (Admin)
* `GET /api/sweets` – Get all sweets
* `GET /api/sweets/search` – Search sweets
* `PUT /api/sweets/:id` – Update sweet (Admin)
* `DELETE /api/sweets/:id` – Delete sweet (Admin)

### Inventory (Protected)

* `POST /api/sweets/:id/purchase` – Purchase a sweet
* `POST /api/sweets/:id/restock` – Restock sweet (Admin)

Each sweet contains:

* `id`
* `name`
* `category`
* `price`
* `quantity`

---

## 🧪 Test-Driven Development (TDD)

This project follows **Red → Green → Refactor** methodology:

1. Write failing tests first
2. Implement minimum logic to pass tests
3. Refactor while keeping tests green

### Testing Tools

* Jest
* Supertest

### Run Tests

```bash
cd server
npm test
```

A test report showing passing test cases validates core business logic and API behavior.

---

## 💻 Local Setup Instructions

### 1️⃣ Clone Repository

```bash
git clone https://github.com/MUDIT122333/sweetshop-kata-incubyte.git
cd Sweet-Shop-Kata
```

---

### 2️⃣ Backend Setup

```bash
cd server
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

Backend runs on: `http://localhost:5000`

---

### 3️⃣ Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## 🖼️ Screenshots

> 📌 Add screenshots of your application here

/screenshots
  ├── login.png![photo_2025-12-14_14-04-48](images/Login.png)

  ├── register.png![photo_2025-12-14_14-04-45](https://github.com/user-attachments/assets/f0a2aa7e-75df-43b6-8c13-f06e149a0693)

  ├── dashboard.png![photo_2025-12-14_14-04-58](https://github.com/user-attachments/assets/09e16efa-c57c-4579-8ee3-10a22c7b0d31)


  ├── search.png
  └── admin-panel.png![photo_2025-12-14_14-04-53](https://github.com/user-attachments/assets/ad46e5bf-707b-4726-badc-cc39420a3d09)


Then embed them like:

```md
![Login Page](screenshots/login.png)
![Dashboard](screenshots/dashboard.png)
```

---

## 🤖 My AI Usage

### AI Tools Used

* **ChatGPT** (OpenAI)

### How I Used AI

* Generated initial backend boilerplate structure
* Helped design REST API endpoints
* Assisted in writing and improving unit & integration tests
* Debugged authentication and database connection issues
* Improved frontend UI structure and React component logic

### My Reflection

AI significantly accelerated my development workflow by reducing setup time and helping debug complex issues. However, all logic was **reviewed, customized, and refactored by me** to ensure correctness, originality, and maintainability. AI was used as a **co-pilot**, not a replacement for understanding.

---

## 🧾 AI Co-Authorship in Git Commits

For commits where AI assistance was used, I followed the required format:

```
Co-authored-by: ChatGPT <AI@users.noreply.github.com>
```

This ensures transparency and aligns with modern development ethics.

---

## 🚀 Optional Deployment

*(Not deployed yet)*

Future deployment targets:

* Frontend: Vercel / Netlify
* Backend: Render / Railway / AWS

---

## ✅ Key Highlights

* Full-stack implementation
* JWT authentication & role-based access
* Persistent database
* TDD with meaningful test coverage
* Clean code & SOLID principles
* Transparent AI usage

---

## 📬 Contact

**Mudit N. Soni**
GitHub: [https://github.com/MUDIT122333](https://github.com/MUDIT122333)

---

⭐ If you like this project, feel free to star the repository!

