# 📇 ContactBook – Full Stack Contact Management System

A modern Full Stack Contact Management System built using **Django REST Framework**, **React**, **MySQL**, and **JWT Authentication**. The application enables users to securely manage personal contacts with authentication, CRUD operations, favorites, dashboard analytics, profile management, and Dark/Light mode.

---

## 🚀 Features

### 🔐 Authentication
- User Registration
- User Login
- User Logout
- JWT Authentication
- HttpOnly Cookie Authentication
- Forgot Password
- Reset Password
- Change Password
- User Profile

### 👥 Contact Management
- Add Contact
- View Contacts
- Edit Contact
- Delete Contact
- Search Contacts
- Favorite / Unfavorite Contacts

### 📊 Dashboard
- Total Contacts
- Favorite Contacts Count
- Companies Count
- Recent Contacts
- Quick Action Buttons

### 🎨 User Interface
- Responsive Design
- Bootstrap 5
- Bootstrap Icons
- Dark Mode / Light Mode
- Modern Dashboard Layout

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router DOM
- Context API
- Axios
- Bootstrap 5
- Bootstrap Icons
- Vite

### Backend
- Django
- Django REST Framework
- Simple JWT
- MySQL
- HttpOnly Cookie Authentication

---

## 📂 Project Structure

```
contact-book-fullstack/
│
├── backend/
│   ├── accounts/
│   ├── contacts/
│   ├── project/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/contact-book-fullstack.git
cd contact-book-fullstack
```

---

## Backend Setup

Navigate to backend folder

```bash
cd backend
```

Create Virtual Environment

```bash
python -m venv venv
```

Activate Virtual Environment

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

Install Dependencies

```bash
pip install -r requirements.txt
```

Create a `.env` file

```env
SECRET_KEY=your_secret_key

DEBUG=True

DB_NAME=your_database_name
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_HOST=localhost
DB_PORT=3306

EMAIL_HOST_USER=your_email@gmail.com
EMAIL_HOST_PASSWORD=your_email_app_password
```

Run Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

Create Superuser

```bash
python manage.py createsuperuser
```

Start Backend Server

```bash
python manage.py runserver
```

---

## Frontend Setup

Navigate to frontend folder

```bash
cd frontend
```

Install Dependencies

```bash
npm install
```

Start Development Server

```bash
npm run dev
```

---

## 📷 Screenshots

Add screenshots of:

- Login Page
- Register Page
- Dashboard
- Contacts Page
- Favorites Page
- Profile Page
- Dark Mode
- Light Mode

---

## 🔮 Future Improvements

- Contact Image Upload
- Import Contacts (CSV)
- Export Contacts (CSV/PDF)
- Contact Groups
- Pagination
- Advanced Filters
- Email Integration

---

## 👨‍💻 Author

**Nikhil Dusa**

- GitHub: https://github.com/Nikhildusa07
- LinkedIn: https://www.linkedin.com/in/nikhil-dusa-71089b1a7/

---

## 📜 License

This project is created for learning, portfolio, and educational purposes.
