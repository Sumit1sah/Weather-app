# 🌤️ Weather App

A clean and responsive weather application built with vanilla HTML, CSS, and JavaScript. It uses the **OpenWeatherMap API** to fetch real-time weather data either by your current GPS location or by searching any city in the world.

---

## ✨ Features

- 📍 **Your Weather** — Detects your current location via GPS and displays live weather
- 🔍 **Search Weather** — Search weather for any city worldwide
- 🌡️ Temperature in Celsius
- 💨 Wind speed, 💧 Humidity, ☁️ Cloud coverage
- 🏳️ Country flag display
- 🔄 Session storage to remember your location across visits
- ⚠️ Error handling for invalid cities and network failures
- ⏳ Loading animation while fetching data

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Page structure & semantics |
| CSS3 | Styling, gradients, responsive layout |
| JavaScript (ES6+) | Logic, API calls, DOM manipulation |
| OpenWeatherMap API | Real-time weather data |
| FlagCDN | Country flag icons |
| Google Fonts (Poppins) | Typography |

---

## 📁 Project Structure

```
weatherforcast/
│
├── index.html        # Main HTML file
├── style.css         # All styles and theming
├── script.js         # App logic and API integration
├── README.md         # Project documentation
│
└── Images/
    ├── location.png  # Location grant icon
    ├── search.png    # Search button icon
    ├── wind.png      # Wind speed icon
    ├── humidity.png  # Humidity icon
    ├── cloud.png     # Cloud coverage icon
    ├── loading.gif   # Loading animation
    ├── not-found.png # Error / city not found image
    └── favicon.ico   # Browser tab icon
```

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- Internet connection (for API calls and fonts)

### Run Locally

1. **Clone or download** this repository:
   ```bash
   git clone https://github.com/your-username/weather-app.git
   ```

2. **Open** `index.html` directly in your browser:
   ```
   Double-click index.html  OR  drag it into your browser
   ```

> ⚠️ No build tools or npm required — it's pure HTML/CSS/JS!

---

## 🔑 API Key

This project uses the [OpenWeatherMap API](https://openweathermap.org/api).

The API key is stored in `script.js`:
```js
const API_KEY = "your_api_key_here";
```

To use your own key:
1. Sign up at [https://openweathermap.org](https://openweathermap.org)
2. Go to **API Keys** in your account dashboard
3. Replace the existing key in `script.js`

---

## 📸 Screenshots

| Your Weather Tab | Search Weather Tab |
|---|---|
| Shows GPS-based weather | Search any city globally |

---

## 🐛 Known Issues / Limitations

- The free OpenWeatherMap plan has a rate limit of **60 calls/minute**
- Geolocation requires the user to **grant browser permission**
- No 5-day forecast (current version shows today's weather only)

---

## 🔮 Future Improvements

- [ ] 5-day / 7-day forecast view
- [ ] Toggle between Celsius and Fahrenheit
- [ ] Weather background changes dynamically (e.g., rainy, sunny)
- [ ] PWA support for offline access
- [ ] Dark/Light mode toggle

---

## 📄 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

---

## 👨‍💻 Author

**Sumit**  
Built **Weather App** with ❤️ using vanilla web technologies.
