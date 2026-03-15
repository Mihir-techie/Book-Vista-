# BookVista - MEAN Stack + ML Recommendation System

Welcome to BookVista! This project is a fully functional online bookstore built with the **MEAN Stack** (MongoDB, Express, Angular, Node.js) and integrated with a **Python Flask Machine Learning API** for personalized book recommendations.

This guide will explain exactly how to start all three servers required to run the application completely on your local machine.

---

## 🛠️ Prerequisites
Before starting, ensure you have the following installed:
1. **Node.js** (v18+) - [Download Here](https://nodejs.org/)
2. **Angular CLI** - Installed globally (`npm install -g @angular/cli`)
3. **MongoDB** - Running locally on port `27017` or a MongoDB URI in `.env`
4. **Python** (v3.8+) - [Download Here](https://www.python.org/)

---

## 🚀 How to Run the Application

The application consists of **three separate pieces** that must all be running at the same time in three separate terminal windows.

### Step 1: Start the Python Machine Learning API (Flask)
This server loads the `.pkl` files and provides AI-driven book recommendations.

1. Open a new terminal.
2. Navigate to the `model` folder:
   ```bash
   cd "model"
   ```
3. (Optional but recommended) Install dependencies if you haven't already:
   ```bash
   pip install flask flask-cors numpy pandas
   ```
4. Start the Flask server:
   ```bash
   python app.py
   ```
   *You should see a message saying "Models loaded successfully" and running on `http://127.0.0.1:5001`.*

<br/>

### Step 2: Start the Backend API (Node.js + Express)
This server handles the database (MongoDB), authentication, cart logic, and communicates with the Flask ML server.

1. Open a **second, new terminal**.
2. Navigate to the `backend` folder:
   ```bash
   cd "backend"
   ```
3. Install dependencies (only needed the first time):
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   *You should see "Server running on port 5000" and "MongoDB Connected".*

<br/>

### Step 3: Start the Frontend UI (Angular)
This is the gorgeous, Kindle-themed website you interact with.

1. Open a **third, new terminal**.
2. Navigate to the `frontend` folder:
   ```bash
   cd "frontend"
   ```
3. Install dependencies (only needed the first time):
   ```bash
   npm install
   ```
4. Start the Angular application:
   ```bash
   npm start
   ```
   *Wait for it to say "Compiled successfully". It will give you a link, usually `http://localhost:4200`.*

---

## 🎉 Open the App
Once all three terminals are running without errors, open your web browser and go to the link provided by the Angular terminal:

👉 **http://localhost:4200**

*(Note: If port 4200 was busy, Angular might have assigned a different port. Always check the Angular terminal output for the correct `Local` URL!)*

### Features to Try:
1. **Toggle the Theme**: Click the ☀️/🌙 icon in the top right to switch between the crisp light mode and the sleek Kindle dark mode!
2. **View ML Recommendations**: Click on any book cover in the catalog. It will take you to the details page and automatically fetch personalized "Because you viewed..." recommendations from your Python Machine Learning server!
3. **Add to Cart**: Add books to your cart and see the counter go up.

Enjoy BookVista!
