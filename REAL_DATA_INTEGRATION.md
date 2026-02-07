# Real-Time Danger Map Data Integration Guide

This guide explains how to integrate real accident data and real-time road hazard information into the RoadSafe danger map.

## 🌐 Available Data Sources

### 1. **Government Traffic APIs** (Recommended)

#### India - Ministry of Road Transport & Highways
- **API**: Not publicly available, requires official partnership
- **Alternative**: State-level traffic police APIs (varies by state)
- **Data**: Accident reports, road closures, construction zones

#### OpenStreetMap Overpass API (Free)
- **URL**: https://overpass-api.de/
- **Data**: Road features, speed limits, traffic signals
- **Usage**: Query OSM data for road infrastructure
```javascript
// Example: Query for schools near roads
const query = `
[out:json];
node["amenity"="school"](around:500,28.6139,77.2090);
out;
`;
```

### 2. **Traffic Data APIs**

#### TomTom Traffic API
- **URL**: https://developer.tomtom.com/traffic-api
- **Free Tier**: 2,500 requests/day
- **Data**: Traffic incidents, road closures, accidents
- **Cost**: Free tier available

#### HERE Traffic API
- **URL**: https://developer.here.com/
- **Free Tier**: 250,000 transactions/month
- **Data**: Real-time traffic incidents, flow data
- **Cost**: Free tier available

#### Google Maps Roads API
- **URL**: https://developers.google.com/maps/documentation/roads
- **Data**: Speed limits, road geometry
- **Cost**: $5 per 1,000 requests (after free tier)

### 3. **Crowdsourced Data**

#### Waze Traffic Data
- **URL**: https://www.waze.com/ccp
- **Program**: Waze for Cities (requires partnership)
- **Data**: User-reported accidents, hazards, police locations
- **Cost**: Free for government partners

#### OpenStreetMap Community
- **URL**: https://www.openstreetmap.org/
- **Data**: Community-maintained road data
- **Cost**: Free

---

## 🔧 Implementation Steps

### Step 1: Choose Your Data Source

For **India-specific data**, I recommend:
1. **Primary**: TomTom or HERE Traffic API (free tier)
2. **Secondary**: OpenStreetMap for static road features
3. **Future**: Partner with local traffic authorities

### Step 2: Create API Service

Create a new file: `src/utils/trafficDataService.js`

```javascript
import axios from 'axios';

const TOMTOM_API_KEY = import.meta.env.VITE_TOMTOM_API_KEY;
const BASE_URL = 'https://api.tomtom.com/traffic/services/5/incidentDetails';

/**
 * Fetch real-time traffic incidents
 * @param {Object} bounds - Map bounds {minLat, minLon, maxLat, maxLon}
 * @returns {Promise<Array>} Array of incidents
 */
export async function getTrafficIncidents(bounds) {
  if (!TOMTOM_API_KEY || TOMTOM_API_KEY === 'your_api_key_here') {
    console.warn('TomTom API key not configured. Using sample data.');
    return [];
  }

  try {
    const response = await axios.get(BASE_URL, {
      params: {
        key: TOMTOM_API_KEY,
        bbox: `${bounds.minLon},${bounds.minLat},${bounds.maxLon},${bounds.maxLat}`,
        fields: '{incidents{type,geometry{type,coordinates},properties{iconCategory,magnitudeOfDelay,events{description,code}}}}',
        language: 'en-GB',
        categoryFilter: '0,1,2,3,4,5,6,7,8,9,10,11,14',
        timeValidityFilter: 'present'
      }
    });

    return response.data.incidents || [];
  } catch (error) {
    console.error('Failed to fetch traffic incidents:', error);
    return [];
  }
}

/**
 * Convert TomTom incident to RoadSafe danger zone format
 */
export function convertIncidentToDangerZone(incident, id) {
  const coords = incident.geometry.coordinates;
  const props = incident.properties;
  
  // Map TomTom categories to our types
  const typeMapping = {
    0: 'accident_hotspot',  // Unknown
    1: 'accident_hotspot',  // Accident
    2: 'poor_visibility',   // Fog
    3: 'poor_visibility',   // Dangerous conditions
    4: 'accident_hotspot',  // Rain
    5: 'poor_visibility',   // Ice
    6: 'poor_visibility',   // Jam
    7: 'sharp_turn',        // Lane closed
    8: 'accident_hotspot',  // Road closed
    9: 'sharp_turn',        // Road works
    10: 'poor_visibility',  // Wind
    11: 'poor_visibility',  // Flooding
  };

  return {
    id: `live-${id}`,
    type: typeMapping[props.iconCategory] || 'accident_hotspot',
    name: props.events?.[0]?.description || 'Traffic Incident',
    position: [coords[1], coords[0]], // Leaflet uses [lat, lon]
    description: `Real-time incident: ${props.events?.[0]?.description || 'Traffic disruption'}`,
    safetyTip: `⚠️ Live incident reported. Delay: ${props.magnitudeOfDelay || 'Unknown'}. Proceed with caution.`,
    severity: props.magnitudeOfDelay > 2 ? 'high' : 'medium',
    isLive: true
  };
}
```

### Step 3: Update DangerMap Component

Modify `src/pages/DangerMap.jsx`:

```javascript
import { useState, useEffect } from 'react';
import { getTrafficIncidents, convertIncidentToDangerZone } from '../utils/trafficDataService';

function DangerMap() {
  const [liveIncidents, setLiveIncidents] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Fetch live incidents when map loads
  useEffect(() => {
    fetchLiveIncidents();
    
    // Refresh every 5 minutes
    const interval = setInterval(fetchLiveIncidents, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchLiveIncidents = async () => {
    setLoading(true);
    try {
      // Delhi area bounds
      const bounds = {
        minLat: 28.4,
        minLon: 77.0,
        maxLat: 28.8,
        maxLon: 77.4
      };
      
      const incidents = await getTrafficIncidents(bounds);
      const converted = incidents.map((inc, idx) => 
        convertIncidentToDangerZone(inc, idx)
      );
      
      setLiveIncidents(converted);
    } catch (error) {
      console.error('Failed to fetch live incidents:', error);
    } finally {
      setLoading(false);
    }
  };

  // Combine static danger zones with live incidents
  const allZones = [...dangerZones, ...liveIncidents];
  
  // Rest of your component...
}
```

### Step 4: Add Environment Variable

Update `.env`:
```
VITE_OPENWEATHER_API_KEY=5da7d755f034dc40d270a783e27d1633
VITE_TOMTOM_API_KEY=your_tomtom_api_key_here
```

Update `.env.example`:
```
VITE_OPENWEATHER_API_KEY=your_api_key_here
VITE_TOMTOM_API_KEY=your_tomtom_api_key_here
```

### Step 5: Visual Indicators for Live Data

Add a "LIVE" badge to real-time incidents in the map popup:

```javascript
<Popup>
  <div className="marker-popup">
    {zone.isLive && (
      <span className="live-badge">🔴 LIVE</span>
    )}
    <h4>{zone.name}</h4>
    <p className="popup-description">{zone.description}</p>
    <div className={`safety-tip severity-${zone.severity}`}>
      <strong>Safety Tip:</strong>
      <p>{zone.safetyTip}</p>
    </div>
  </div>
</Popup>
```

Add CSS for live badge:
```css
.live-badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background: #ef4444;
  color: white;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
}
```

---

## 🆓 Free API Options (No Credit Card Required)

### 1. **OpenWeather Road Risk API**
- **URL**: https://openweathermap.org/api/road-risk
- **Free Tier**: 1,000 calls/day
- **Data**: Weather-based road risk assessment

### 2. **OpenStreetMap Overpass API**
- **URL**: https://overpass-api.de/
- **Free**: Unlimited (fair use)
- **Data**: Road infrastructure, schools, hospitals

### 3. **India Government Open Data**
- **URL**: https://data.gov.in/
- **Free**: Yes
- **Data**: Historical accident data by state
- **Note**: Not real-time, but useful for hotspot analysis

---

## 📊 Sample Implementation with Government Data

If you want to use India's open government data:

```javascript
// Fetch historical accident data from data.gov.in
async function getHistoricalAccidents() {
  // Example: Delhi accident data
  const response = await axios.get(
    'https://data.gov.in/api/datastore/resource.json',
    {
      params: {
        resource_id: 'your_resource_id',
        api_key: 'your_data_gov_in_key',
        limit: 100
      }
    }
  );
  
  return response.data.records;
}

// Convert to danger zones
function convertHistoricalData(accidents) {
  return accidents.map((accident, idx) => ({
    id: `historical-${idx}`,
    type: 'accident_hotspot',
    name: accident.location,
    position: [accident.latitude, accident.longitude],
    description: `${accident.total_accidents} accidents reported in ${accident.year}`,
    safetyTip: '⚠️ Historical accident hotspot. Drive with extra caution.',
    severity: accident.total_accidents > 10 ? 'high' : 'medium',
    isHistorical: true
  }));
}
```

---

## 🚀 Quick Start (Recommended)

**For immediate real-time data**, I recommend:

1. **Sign up for TomTom** (free tier, no credit card):
   - Go to https://developer.tomtom.com/
   - Create free account
   - Get API key (2,500 requests/day free)

2. **Add to your .env**:
   ```
   VITE_TOMTOM_API_KEY=your_key_here
   ```

3. **I can implement the integration** if you provide the API key!

---

## 📝 Notes

- **Rate Limits**: Free tiers have daily limits - cache data to minimize requests
- **Refresh Interval**: Update every 5-10 minutes for real-time feel
- **Fallback**: Always keep sample data as fallback when APIs fail
- **Privacy**: Real-time data doesn't include personal information
- **Accuracy**: Traffic APIs are 90%+ accurate for major roads

---

## 🤝 Need Help?

Let me know if you want me to:
1. Implement any of these integrations
2. Set up a specific API
3. Create a hybrid system (static + live data)
4. Add user-reported hazard submission

Just provide the API key and I'll integrate it into your RoadSafe app!
