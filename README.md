# 🥗 Yuka - Products Score

A modern, full-stack mobile application for scanning product barcodes and viewing detailed nutritional information and health scores. Built with React Native (Expo), Node.js, PostgreSQL, and Docker.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Expo](https://img.shields.io/badge/Expo-SDK%2054-000020.svg?style=flat&logo=expo)
![Node](https://img.shields.io/badge/Node.js-18+-339933.svg?style=flat&logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15+-336791.svg?style=flat&logo=postgresql)

## ✨ Features

### 📱 Mobile App
- **Barcode Scanning**: Scan product barcodes using your device camera
- **Product Information**: View detailed nutritional data, ingredients, and health scores
- **Smart Scoring**: AI-powered nutritional analysis (0-100 score)
- **Healthier Alternatives**: Get suggestions for better product choices
- **Favorites**: Save your favorite products for quick access
- **Scan History**: Track all previously scanned products
- **Search**: Find products by name or barcode
- **Dark/Light Mode**: Automatic theme switching
- **Modern UI**: Beautiful animations and gradient designs
- **Guest Mode**: Use the app without creating an account

### 🔧 Backend
- **RESTful API**: Express.js backend with comprehensive endpoints
- **Authentication**: JWT-based user authentication
- **OpenFoodFacts Integration**: Fallback to external API for unknown products
- **Scoring Engine**: Custom algorithm for health score calculation
- **PostgreSQL Database**: Robust data storage with JSONB support
- **API Documentation**: Interactive Swagger UI
- **Docker Support**: Easy deployment with Docker Compose

## 🏗️ Architecture

```
yuka_app/
├── mobile/              # React Native (Expo) mobile app
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── screens/     # App screens
│   │   ├── navigation/  # Navigation setup
│   │   ├── services/    # API integration
│   │   ├── stores/      # Zustand state management
│   │   └── styles/      # Theme and styling
│   ├── assets/          # Images and fonts
│   ├── app.json         # Expo configuration
│   └── eas.json         # EAS Build configuration
│
├── backend/             # Node.js Express backend
│   ├── src/
│   │   ├── config/      # Database configuration
│   │   ├── controllers/ # Request handlers
│   │   ├── middleware/  # Auth & validation
│   │   ├── routes/      # API routes
│   │   └── services/    # Business logic
│   ├── Dockerfile       # Backend Docker image
│   └── package.json
│
├── database/            # PostgreSQL
│   ├── migrations/      # Schema migrations
│   └── seeds/           # Sample data
│
└── docker-compose.yml   # Orchestration
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Docker** & **Docker Compose** ([Download](https://www.docker.com/))
- **Expo CLI** (installed via npx)
- **EAS CLI** for building APK (optional)

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/yuka-products-score.git
cd yuka-products-score
```

### 2️⃣ Start Backend Services (Docker)

```bash
# Start PostgreSQL and Backend API
docker-compose up -d

# View logs
docker-compose logs -f backend
```

The backend will be available at:
- **API**: `http://localhost:3001`
- **Swagger Docs**: `http://localhost:3001/api-docs`
- **Health Check**: `http://localhost:3001/health`

### 3️⃣ Configure Mobile App

Update the API URL in `mobile/src/services/api.ts`:

```typescript
// For physical device or Expo Go, use your machine's IP
const BASE_URL = 'http://YOUR_LOCAL_IP:3001';

// For iOS simulator
const BASE_URL = 'http://localhost:3001';

// For Android emulator
const BASE_URL = 'http://10.0.2.2:3001';
```

To find your local IP:
- **macOS/Linux**: `ifconfig | grep "inet "`
- **Windows**: `ipconfig`

### 4️⃣ Start Mobile App

```bash
cd mobile
npm install
npx expo start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your physical device

## 📦 Building for Production

### Android APK

```bash
cd mobile

# First time: Login to Expo
eas login

# Build APK
eas build -p android --profile preview

# Download the APK from the provided link
```

### iOS (Requires macOS & Apple Developer Account)

```bash
eas build -p ios --profile production
```

## 🔑 Environment Variables

### Backend (.env)

Create `backend/.env`:

```env
PORT=3000
DB_HOST=db
DB_PORT=5432
DB_NAME=yukadb
DB_USER=yukauser
DB_PASSWORD=yukapass
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

## 📡 API Endpoints

### Authentication
- `POST /auth/signup` - Create new account
- `POST /auth/login` - Login

### Products
- `GET /product/:barcode` - Get product by barcode
- `POST /product` - Create new product
- `GET /product/:id/alternatives` - Get healthier alternatives

### User
- `GET /user/history` - Get scan history
- `POST /user/history` - Add to history
- `GET /user/favorites` - Get favorite products
- `POST /user/favorites` - Add to favorites
- `DELETE /user/favorites/:id` - Remove from favorites

Full API documentation available at `http://localhost:3001/api-docs`

## 🎨 Tech Stack

### Mobile
- **React Native** 0.81.5
- **Expo SDK** 54.0.0
- **TypeScript**
- **React Navigation** 6
- **Zustand** (State Management)
- **Expo Camera** (Barcode Scanning)
- **Axios** (HTTP Client)
- **Expo Linear Gradient**
- **@expo/vector-icons**

### Backend
- **Node.js** 18+
- **Express.js** 4
- **PostgreSQL** 15+
- **JWT Authentication**
- **Bcrypt** (Password Hashing)
- **Joi** (Validation)
- **Swagger/OpenAPI** (Documentation)
- **OpenFoodFacts API** Integration

### DevOps
- **Docker** & **Docker Compose**
- **EAS Build** (Expo Application Services)

## 🧮 Scoring Algorithm

The app calculates a health score (0-100) based on:

```
Score = 100 - (penalties from nutrients + additives)
```

**Penalties:**
- High calories: -15
- High fat: -10
- High saturated fat: -10
- High sugar: -15
- High salt: -15
- Harmful additives: -5 each

**Bonuses:**
- High protein: +5
- Low calories: +5

## 🗄️ Database Schema

### Products Table
```sql
- id (SERIAL PRIMARY KEY)
- barcode (VARCHAR UNIQUE)
- name (VARCHAR)
- brand (VARCHAR)
- image_url (TEXT)
- category_id (INTEGER)
- nutriscore (CHAR)
- nova_score (INTEGER)
- ecoscore (CHAR)
- score (INTEGER)
- color (VARCHAR)
- nutrients (JSONB)
- additives (JSONB)
- pros (JSONB)
- cons (JSONB)
```

### Users Table
```sql
- id (SERIAL PRIMARY KEY)
- email (VARCHAR UNIQUE)
- password (VARCHAR)
- created_at (TIMESTAMP)
```

### Favorites & History Tables
```sql
- favorites (user_id, product_id, created_at)
- history (user_id, product_id, scanned_at)
```

## 🐛 Troubleshooting

### Backend Issues

**Database connection failed:**
```bash
# Check if containers are running
docker-compose ps

# Restart services
docker-compose restart

# View logs
docker-compose logs backend db
```

### Mobile Issues

**Can't connect to backend:**
1. Check that backend is running: `curl http://localhost:3001/health`
2. Update `BASE_URL` in `mobile/src/services/api.ts` with your local IP
3. Ensure phone/emulator is on the same network

**Camera not working:**
- Grant camera permissions in device settings
- For iOS simulator, camera scanning won't work (use a physical device)

**Build failed - Missing assets:**
```bash
cd mobile
# Ensure assets directory exists with required files
ls assets/
# Should show: icon.png, splash.png, adaptive-icon.png, favicon.png
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [OpenFoodFacts](https://world.openfoodfacts.org/) for product data API
- [Expo](https://expo.dev/) for the amazing development platform
- Inspired by the [Yuka](https://yuka.io/) mobile app

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Made with ❤️ and React Native**
