# 🌤️ Weather Dashboard

A modern and responsive weather application built with **React** that allows users to search for current weather information, save their favorite cities, and access them anytime.

This project was developed to practice modern React concepts such as component-based architecture, state management, API integration, routing, persistent storage, and end-to-end testing while building a clean and user-friendly interface.

---

## 🚀 Features

- 🔍 Search weather by city name
- 🌡️ Display current temperature and weather details
- ⭐ Add and remove favorite cities
- 💾 Persist favorites with Local Storage
- 📱 Fully responsive design
- ⚡ Loading and error handling
- 🚧 Custom 404 page
- ✅ End-to-End testing with Cypress

---

## 🛠️ Tech Stack

- React 19
- React Router
- Vite
- Axios
- Tailwind CSS v4
- React Icons
- Cypress

---

## 📂 Project Structure

```text
src
├── api
│   ├── weatherApi.js
│   └──
├── assets
├── components
├── pages
├── App.jsx
└── main.jsx
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/<your-username>/weather-dashboard.git
```

Navigate to the project folder:

```bash
cd weather-dashboard
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file in the project root and add your OpenWeather API key.

```env
VITE_OPENWEATHER_API_KEY=your_api_key
```

---

## 📸 Screenshots

### Home Page

![Home Page](./screenshots/home.png)

### Favorites Page

![Favorites Page](./screenshots/favorites.png)

---

---

## 🎯 Key Concepts

During this project, I improved my understanding of:

- React component architecture
- State management with `useState`
- Side effects with `useEffect`
- React Router
- API requests with Axios
- Adapter Pattern
- Local Storage
- Responsive UI with Tailwind CSS
- End-to-End testing with Cypress

---

## 🚀 Future Improvements

- 5-day weather forecast
- Dark mode
- Temperature unit conversion (°C / °F)
- Geolocation support
- Weather charts

---

## 📄 License

This project is licensed under the MIT License.
