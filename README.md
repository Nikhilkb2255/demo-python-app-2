# Modern Django Full-Stack Application

A premium full-stack application featuring a powerful **Django REST Framework** backend and a stunning **React + Vite** frontend. This project demonstrates a decoupled architecture with seamless API integration and a high-end user interface.

## 🏗️ Architecture Overview

The project is split into two main components:

- **Backend**: Django (Python) based REST API serving data models for Products, Categories, and Blog Posts.
- **Frontend**: React (Vite) based Single Page Application (SPA) using Tailwind CSS for a modern, glassmorphic design.

---

## 🎨 Tech Stack

### Backend
- **Python 3.x**
- **Django 4.2+**: Core framework.
- **Django REST Framework**: For building the Web APIs.
- **SQLite**: Local database for development.
- **CORS Headers**: To enable cross-origin requests from the frontend.

### Frontend
- **React 18**: UI Logic.
- **Vite**: Ultra-fast build tool and dev server.
- **Tailwind CSS**: Utility-first CSS for premium styling.
- **Framer Motion**: Smooth micro-animations and transitions.
- **Lucide React**: High-quality vector icons.
- **Axios**: Promised-based HTTP client for API calls.

---

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 18+ & npm

### Running the Application
The simplest way to start the entire stack is using the provided master script:

```bash
chmod +x start.sh
./start.sh
```

This will:
1. Start the **Django Backend** at `http://localhost:8000`
2. Start the **React Frontend** at `http://localhost:5173`

---

## 🔌 API Documentation

### Base URL: `http://localhost:8000/api/v1/`

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/health/` | `GET` | System health check and DB status |
| `/test/` | `GET` | Statistics about products, categories, and posts |
| `/products/` | `GET` | List all active products (Supports filtering) |
| `/categories/` | `GET` | List all product categories |
| `/blog-posts/` | `GET` | List all published blog articles |

**Filtering Example**:
- Search products: `GET /api/v1/products/?search=keyboard`
- Filter by category: `GET /api/v1/products/?category=1`

---

## 🧪 Testing

### API Test Script
A dedicated Python script is included to quickly verify backend functionality without a browser:

```bash
python3 test_apis.py
```

### Admin Access
The Django Admin panel is pre-configured for data management:
- **URL**: `http://localhost:8000/admin/`
- **Username**: `admin`
- **Password**: `admin123`

---

## 📁 Project Structure

```text
.
├── backend/            # Django Project Root
│   ├── demo_app/       # Main App Logic (Models, Views, Serializers)
│   ├── demo_django/    # Project Configuration (Settings, URLs)
│   ├── manage.py       # Django CLI
│   └── run.sh          # Backend startup script
├── frontend/           # React Project Root
│   ├── src/            # Components, API logic, and App styles
│   ├── package.json    # Frontend dependencies
│   └── vite.config.js  # Vite configuration
├── start.sh            # Global startup script
└── test_apis.py        # Backend API testing utility
```

---

## ✨ Features
- **Premium UI**: Dark mode, glassmorphism effects, and responsive layouts.
- **Dynamic Search**: Real-time product searching.
- **Automated Setup**: Virtual environments and sample data generation are handled automatically.
- **Decoupled Design**: Easy to scale the frontend and backend independently.
