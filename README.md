# 🌿 GREEN DOCTOR — AI Plant Disease Detection Platform

A full-stack web application that helps Indian farmers diagnose plant diseases using AI-powered image analysis.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+ → [Download](https://nodejs.org)
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas)) 
- **npm** v9+

---

## 📦 Installation

### 1. Clone / Open the project
```bash
cd projectneu
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../client
npm install
```

### 4. Configure Environment
Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/greendoctor
JWT_SECRET=greendoctor_secret_key_2024
NODE_ENV=development
```

For MongoDB Atlas, replace MONGO_URI with your connection string.

### 5. Seed Demo Users
```bash
cd ..
node server/seed.js
```

---

## ▶️ Running the App

### Terminal 1 — Backend
```bash
cd server
npm run dev
```
Server runs at: `http://localhost:5000`

### Terminal 2 — Frontend
```bash
cd client
npm start
```
App opens at: `http://localhost:3000`

---

## 🔑 Demo Credentials

| Role   | Email                      | Password   |
|--------|----------------------------|------------|
| Admin  | admin@greendoctor.com      | admin123   |
| Farmer | farmer@greendoctor.com     | farmer123  |

---

## 🌿 Features

### Farmer Panel
- 📷 **Plant Disease Diagnosis** — Upload photo → AI analysis → instant results
- 📋 **Detailed Reports** — Disease info, symptoms, causes, stage progression
- 💊 **Treatment Plans** — Chemical + organic treatments, fertilizers, step-by-step guide
- 🌦️ **Climate Analysis** — Favorable/unfavorable conditions for disease
- 🛒 **Marketplace** — Buy pesticides/fertilizers from BigHaat, AgroStar, Iffco eBazar
- 📚 **Disease Library** — Browse 6+ diseases with full details
- 📊 **History** — All past diagnoses with search and delete
- 🤖 **AI Chatbot** — 24/7 farming assistant

### Admin Panel
- 📊 Analytics dashboard with charts
- 👥 User management (view/delete)
- 🔬 All diagnoses monitoring
- 📚 Disease database view

---

## 🏗️ Project Structure

```
projectneu/
├── client/                    # React Frontend
│   └── src/
│       ├── components/        # Navbar, Chatbot, WeatherWidget
│       ├── context/           # AuthContext
│       ├── pages/             # All page components
│       └── utils/             # API utility
├── server/                    # Node.js Backend
│   ├── data/diseases.js       # Disease database (mock AI)
│   ├── middleware/auth.js     # JWT authentication
│   ├── models.js              # MongoDB schemas
│   ├── routes/                # API routes
│   │   ├── auth.js
│   │   ├── diagnosis.js
│   │   ├── admin.js
│   │   └── diseases.js
│   ├── seed.js                # Demo data seeder
│   └── index.js               # Express server
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint                  | Description              | Auth     |
|--------|---------------------------|--------------------------|----------|
| POST   | /api/auth/register        | Register user            | Public   |
| POST   | /api/auth/login           | Login                    | Public   |
| GET    | /api/auth/me              | Get current user         | Required |
| POST   | /api/diagnosis/analyze    | Analyze plant image      | Required |
| GET    | /api/diagnosis/history    | User's diagnosis history | Required |
| GET    | /api/diagnosis/:id        | Get single diagnosis     | Required |
| DELETE | /api/diagnosis/:id        | Delete diagnosis         | Required |
| GET    | /api/diseases             | List diseases            | Public   |
| GET    | /api/diseases/:id         | Get disease details      | Public   |
| GET    | /api/admin/stats          | Admin analytics          | Admin    |
| GET    | /api/admin/users          | All users                | Admin    |
| GET    | /api/admin/diagnoses      | All diagnoses            | Admin    |
| GET    | /api/weather              | Mock weather data        | Public   |

---

## 🧠 AI Integration

Currently uses a **mock AI model** that:
- Randomly selects from 6 disease profiles based on crop type
- Returns 78-98% confidence scores
- Provides full disease analysis, treatments, and marketplace data

### To integrate a real ML model:
Replace the `analyzeImage()` function in `server/routes/diagnosis.js` with:
- **Plant.id API** — `https://plant.id`
- **PlantNet API** — `https://my.plantnet.org`
- **TensorFlow.js** model loaded server-side
- **Google Cloud Vision** with custom AutoML model

---

## 🌐 Diseases in Database

1. 🍄 **Rice Blast** (Fungal) — High severity
2. 🍅 **Tomato Early Blight** (Fungal) — Medium severity
3. ⬜ **Powdery Mildew** (Fungal) — Medium severity
4. 🦠 **Bacterial Leaf Blight** (Bacterial) — High severity
5. 🌱 **Nitrogen Deficiency** (Nutrient) — Medium severity
6. 🔬 **Tomato Leaf Curl Virus** (Viral) — High severity

---

## 🐳 Docker (Optional)

```dockerfile
# Add to server/Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

---

## 📱 Supported Languages
English, Hindi, Punjabi, Marathi, Telugu, Tamil, Kannada, Gujarati

---

## 🤝 Contributing
Built for Indian farmers. PRs welcome for:
- More disease profiles
- Real ML model integration
- Regional language translations
- Mobile app (React Native)
