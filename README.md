# 🛡️ RoadSafe - Drive Safe. Arrive Alive.

A modern, responsive web application focused on road accident prevention and driver awareness. RoadSafe helps drivers make informed decisions through interactive danger zone maps, real-time weather alerts, and driver readiness assessments.

[![React](https://img.shields.io/badge/React-18.3-61dafb?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646cff?logo=vite)](https://vitejs.dev/)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?logo=leaflet)](https://leafletjs.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 🌟 Features

### 🗺️ Interactive Danger Zone Map
- **Multi-city support**: Switch between 6 major Indian cities (Delhi, Mumbai, Bangalore, Chennai, Hyderabad, Pune)
- **Real-time markers**: View accident hotspots, school zones, sharp turns, and poor visibility areas
- **Custom markers**: Color-coded icons for easy identification
- **Interactive filtering**: Filter by danger zone type
- **Detailed safety tips**: Click markers for location-specific safety recommendations

### 🌦️ Live Weather + Safety Alerts
- **Real-time weather data**: Powered by OpenWeather API
- **Location-based**: Search by city or use geolocation
- **Dynamic safety tips**: Weather-specific driving recommendations
- **Severity-based alerts**: Critical, high, medium, and low severity warnings
- **Demo mode**: Works without API key for testing

### ✅ Driver Safety Check
- **Pre-drive checklist**: 6-point safety verification
- **Reaction time test**: Interactive alertness assessment
- **Performance feedback**: Real-time evaluation with historical statistics
- **Final assessment**: Combined readiness recommendation

### 📱 Responsive Design
- **Mobile-first approach**: Optimized for all screen sizes
- **Modern UI**: Glassmorphism effects, smooth animations, gradient backgrounds
- **Accessible**: Semantic HTML and ARIA labels

## 🚀 Quick Start

### Prerequisites
- **Node.js** 16+ and npm
- (Optional) OpenWeather API key for real-time weather data

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/roadsafe.git
cd roadsafe
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables** (Optional)
```bash
# Copy the example file
cp .env.example .env

# Add your OpenWeather API key to .env
VITE_OPENWEATHER_API_KEY=your_api_key_here
```

4. **Start the development server**
```bash
npm run dev
```

5. **Open your browser**
```
http://localhost:5173
```

## 📸 Screenshots

### Home Page
Clean, modern landing page with feature highlights and impact statistics.

### Danger Zone Map
Interactive map with city selector and filterable danger zones.

### Weather Alerts
Real-time weather data with severity-based safety recommendations.

### Safety Check
Pre-drive checklist and reaction time test for driver readiness.

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | UI framework |
| **Vite** | Build tool & dev server |
| **React Router** | Client-side routing |
| **Leaflet** | Interactive mapping |
| **React-Leaflet** | React bindings for Leaflet |
| **Axios** | HTTP client for API calls |
| **OpenWeather API** | Real-time weather data |
| **CSS3** | Modern styling with custom properties |

## 📁 Project Structure

```
roadsafe/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── LoadingSpinner.jsx
│   │   └── ErrorMessage.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   ├── DangerMap.jsx
│   │   ├── Weather.jsx
│   │   ├── SafetyCheck.jsx
│   │   └── About.jsx
│   ├── data/               # Static data
│   │   └── dangerZones.js
│   ├── utils/              # Utility functions
│   │   ├── weatherService.js
│   │   └── safetyTips.js
│   ├── App.jsx             # Main app component
│   ├── App.css             # Global styles
│   └── main.jsx            # Entry point
├── public/                 # Static assets
├── .env.example            # Environment variables template
├── package.json
└── README.md
```

## 🔑 API Keys

### OpenWeather API (Optional)
1. Sign up at [OpenWeather](https://openweathermap.org/api)
2. Get your free API key (2,500 calls/day)
3. Add to `.env` file:
   ```
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```
4. Restart the dev server

**Note**: The app works in demo mode without an API key!

## 🌐 Available Cities

The danger map currently supports:
- 🏛️ **Delhi** - 6 danger zones
- 🌊 **Mumbai** - 6 danger zones
- 🌳 **Bangalore** - 6 danger zones
- 🏖️ **Chennai** - 6 danger zones
- 🏰 **Hyderabad** - 6 danger zones
- ⛰️ **Pune** - 6 danger zones

Each city includes:
- Accident hotspots
- School zones
- Sharp turns
- Poor visibility areas

## 🧪 Testing

### Manual Testing
1. Navigate through all pages using the navbar
2. Test the danger map:
   - Switch between cities
   - Filter by danger zone type
   - Click markers for safety tips
3. Test weather alerts:
   - Search for different cities
   - Try "Use My Location" (requires browser permission)
4. Complete the safety check:
   - Check all items
   - Take the reaction time test multiple times
5. Test mobile responsiveness (resize browser)

## 📦 Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` folder.

## 🚀 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Deploy to GitHub Pages
```bash
npm run build
# Push the dist folder to gh-pages branch
```

## 🔮 Future Enhancements

- [ ] Real-time traffic data integration (TomTom/HERE API)
- [ ] User-reported hazard submission
- [ ] Route planning with safety scores
- [ ] Push notifications for nearby hazards
- [ ] Mobile apps (iOS/Android)
- [ ] Community features and ratings
- [ ] AI-powered risk prediction
- [ ] Integration with vehicle systems

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- OpenStreetMap contributors for map data
- OpenWeather for weather API
- Leaflet for mapping library
- React community for excellent documentation

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Contact: your.email@example.com

---

**Remember: Drive Safe. Arrive Alive.** 🛡️

Made with ❤️ for safer roads
