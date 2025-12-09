# Temanggung Coffee Premium Website

A highly interactive, animated, and modern MERN stack website for a premium coffee brand from Temanggung, Indonesia.

## Tech Stack

### Frontend
- **React** (Vite + JSX)
- **Tailwind CSS** (Styling & Dark/Light Mode)
- **Framer Motion** (Animations & Transitions)
- **Lenis** (Smooth Scrolling)
- **Axios** (API Requests)
- **Lucide React** (Icons)

### Backend
- **Node.js** & **Express**
- **MongoDB** (Mongoose)
- **Cors** & **Dotenv**

## Prerequisites
- Node.js (v16+)
- MongoDB (Running locally or valid URI)

## Installation & Setup

### 1. Backend Setup
Navigate to the `server` directory and install dependencies:
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory (optional if using local mongo defaults):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/temanggung_coffee
```

Start the backend server:
```bash
npm run dev
# Server will run on http://localhost:5000
```

### 2. Frontend Setup
Navigate to the `client` directory and install dependencies:
```bash
cd client
npm install
```

Start the development server:
```bash
npm run dev
# App will run on http://localhost:5173
```

## Features
- **Smooth Scrolling**: Implemented using Lenis for a premium feel.
- **Animations**: Scroll reveal, parallax hero, hovering cards, and smooth transitions.
- **Dark/Light Mode**: Toggle support with persisted preference.
- **Authentication**: Secure Login/Register with JWT & Password Validation (Uppercase required).
- **E-commerce**: Shop page with filtering, search, cart management, and order tracking.
- **User Dashboard**: Dedicated Dashboard for order history and Profile for account management.
- **API Integration**: Dynamic product loading and contact form submission.

## Project Structure
```
/client       # React Frontend
  /src
    /components  # UI Components (Hero, Navbar, etc.)
    /assets      # Static assets
/server       # Express Backend
  /models        # Mongoose Models
  index.js       # Server Entry Point
```
