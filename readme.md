# Library - Loan Management System

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-5.x-blue?logo=express)
![MySQL](https://img.shields.io/badge/MySQL-8.x-blue?logo=mysql)
![Vite](https://img.shields.io/badge/Vite-4.x-purple?logo=vite)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.x-purple?logo=bootstrap)

---

> **A modern, full-stack web application for managing library book loans, users, and authentication.**

---

## 📚 Table of Contents
- [Library - Loan Management System](#library---loan-management-system)
  - [📚 Table of Contents](#-table-of-contents)
  - [Description](#description)
  - [Features](#features)
  - [Screenshots](#screenshots)
  - [Execution Instructions](#execution-instructions)
  - [Technologies Used](#technologies-used)
  - [Coder Information](#coder-information)

## Description
This system allows the management of book loans in a library. It includes features to manage users, books, and loans, as well as user authentication (registration and login). The frontend is a web application and the backend is a REST API.

## Features
- 📖 **Book Loan Management:** Create, update, and delete book loans.
- 👤 **User Management:** Register, edit, and remove users.
- 🔒 **Authentication:** Secure login and registration for users.
- 📚 **Book Catalog:** Manage book information (title, author, year, etc.).
- 🖥️ **Modern UI:** Responsive design with Bootstrap 5.
- ⚡ **Fast Development:** Powered by Vite for instant frontend reloads.
- 🛡️ **RESTful API:** Clean and scalable backend with Express.js.

## Screenshots
> _Add your own screenshots here !_

![Loans View Example](docs/screenshot-loans.png)
![Users View Example](docs/screenshot-users.png)

## Execution Instructions

1. **Clone the repository and enter the folder:**
   ```bash
   git clone <repo-url>
   cd bibloteca
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure the database:**
   - Create a MySQL database and adjust the connection in `server/conexion_db.js`.
   - Run the seeders to load sample data:
     ```bash
     node server/seeders/run_seeders.js
     ```

4. **Start the backend:**
   ```bash
   node server/index.js
   ```

5. **Start the frontend (Vite):**
   ```bash
   npm run dev
   ```
   Go to `http://localhost:5173` in your browser.

## Technologies Used
- Node.js
- Express.js
- MySQL
- Vite
- Bootstrap 5
- JavaScript (ES Modules)

## Coder Information
- **Full name:** Juan Sebastián Quiroga Rey
- **Clan:** Dell
- **Email:** juansebastianquirogarey@gmail.com
- **Document:** 1001372911
