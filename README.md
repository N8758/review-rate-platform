# ⭐ Review & Rate

A modern full-stack web application where users can create accounts, log in, add companies, and view company ratings and reviews with a clean UI inspired by Figma design.

---

## 🚀 Features

### Authentication
- User Signup
- User Login
- Form validation
- Email validation
- Password validation
- Authentication using token storage

### Company Management
- Add company
- Upload company logo
- Add logo using URL
- Company description
- Founded date selection
- Company location/address

### Review System
- Star ratings (1–5)
- Review count display
- Company review details
- Dynamic company cards

### UI Features
- Modern responsive UI
- Figma inspired design
- Smooth hover effects
- Modal popup for Add Company
- Custom form validation
- Mobile responsive layout

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router DOM
- CSS3
- Axios

### Backend
- Node.js
- Express.js

### Database
- MongoDB

---

## 📂 Project Structure

Frontend

```bash
frontend/
│
├── components/
│   ├── Navbar.jsx
│   ├── AddCompanyModal.jsx
│   ├── CompanyCard.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│
├── services/
│   ├── authApi.js
│
├── context/
│   ├── AuthContext.jsx
│
├── App.jsx
├── main.jsx
```

Backend

```bash
backend/
│
├── routes/
├── controllers/
├── models/
├── middleware/
├── server.js
```

---

## ⚙ Installation

Clone repository

```bash
git clone https://github.com/yourusername/review-rate.git
```

Go inside project

```bash
cd review-rate
```

Install frontend packages

```bash
npm install
```

Install backend packages

```bash
npm install
```

---

## ▶ Run Project

Frontend

```bash
npm run dev
```

Backend

```bash
npm start
```

---

## 🔒 Validation Rules

### Signup

- Name cannot be empty
- Email must be valid
- Password minimum length: 6

### Login

- Email cannot be empty
- Password cannot be empty

### Add Company

- Company name required
- Address required
- Founded date required
- Logo required
- Address must contain valid format

Example:

```text
Office No 201, MG Road, Pune, Maharashtra - 411005
```

---

## 📸 Sample Company Data

Company Name:

```text
TechNova Solutions Pvt. Ltd.
```

Address:

```text
Office No 201, 2nd Floor, Tech Park Building,
MG Road, Shivaji Nagar,
Pune, Maharashtra - 411005, India
```

Description:

```text
TechNova Solutions provides web development,
mobile applications, cloud services and AI solutions.
```

---

## Future Improvements

- Search company
- Filter company
- Sort by ratings
- User profile page
- Edit company details
- Delete company
- Dark mode
- Review comments

---

## 👨‍💻 Developer

Developed by:

Nilesh Kondiram Pulate
