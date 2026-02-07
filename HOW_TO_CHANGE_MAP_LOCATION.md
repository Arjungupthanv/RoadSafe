# How to Change the Danger Map Location

## Quick Guide

To change the map location to your city, you need to:
1. **Update the map center coordinates** (where the map focuses)
2. **Update the danger zone coordinates** (where the markers appear)

---

## Step 1: Find Your City's Coordinates

### Method 1: Use Google Maps
1. Go to [Google Maps](https://www.google.com/maps)
2. Search for your city
3. Right-click on the location
4. Click on the coordinates (they'll be copied)
5. Format: `latitude, longitude` (e.g., `19.0760, 72.8777` for Mumbai)

### Method 2: Common Indian Cities

| City | Latitude | Longitude | Coordinates |
|------|----------|-----------|-------------|
| **Mumbai** | 19.0760 | 72.8777 | `[19.0760, 72.8777]` |
| **Bangalore** | 12.9716 | 77.5946 | `[12.9716, 77.5946]` |
| **Chennai** | 13.0827 | 80.2707 | `[13.0827, 80.2707]` |
| **Hyderabad** | 17.3850 | 78.4867 | `[17.3850, 78.4867]` |
| **Kolkata** | 22.5726 | 88.3639 | `[22.5726, 88.3639]` |
| **Pune** | 18.5204 | 73.8567 | `[18.5204, 73.8567]` |
| **Ahmedabad** | 23.0225 | 72.5714 | `[23.0225, 72.5714]` |
| **Jaipur** | 26.9124 | 75.7873 | `[26.9124, 75.7873]` |
| **Delhi** | 28.6139 | 77.2090 | `[28.6139, 77.2090]` (current) |

---

## Step 2: Update Map Center

**File**: `c:\RoadSafe\src\pages\DangerMap.jsx`

**Line 32** - Change this line:
```javascript
const center = [28.6139, 77.2090]; // Delhi center
```

**To** (example for Mumbai):
```javascript
const center = [19.0760, 72.8777]; // Mumbai center
```

---

## Step 3: Update Danger Zone Markers

**File**: `c:\RoadSafe\src\data\dangerZones.js`

You need to update the `position` coordinates for each danger zone.

### Example: Converting to Mumbai

**Before** (Delhi coordinates):
```javascript
{
  id: 1,
  type: 'accident_hotspot',
  name: 'Highway 101 Intersection',
  position: [28.6139, 77.2090], // Delhi
  description: '...',
  safetyTip: '...',
  severity: 'high'
}
```

**After** (Mumbai coordinates):
```javascript
{
  id: 1,
  type: 'accident_hotspot',
  name: 'Western Express Highway Junction',
  position: [19.0760, 72.8777], // Mumbai - Andheri area
  description: 'High accident frequency zone near Andheri.',
  safetyTip: '⚠️ Reduce speed to 40 km/h. Watch for sudden lane changes.',
  severity: 'high'
}
```

### Quick Mumbai Example Coordinates

Here are 8 sample locations around Mumbai you can use:

```javascript
export const dangerZones = [
  {
    id: 1,
    type: 'accident_hotspot',
    name: 'Western Express Highway - Andheri',
    position: [19.1197, 72.8464],
    description: 'High-speed highway with frequent accidents.',
    safetyTip: '⚠️ Maintain lane discipline. Speed limit 80 km/h.',
    severity: 'high'
  },
  {
    id: 2,
    type: 'school_zone',
    name: 'Bandra School Area',
    position: [19.0596, 72.8295],
    description: 'Multiple schools in the area.',
    safetyTip: '🏫 School zone. Speed limit 20 km/h during school hours.',
    severity: 'medium'
  },
  {
    id: 3,
    type: 'sharp_turn',
    name: 'Marine Drive Curve',
    position: [18.9432, 72.8236],
    description: 'Sharp curve along the coastline.',
    safetyTip: '🔄 Sharp turn ahead. Reduce speed.',
    severity: 'medium'
  },
  {
    id: 4,
    type: 'poor_visibility',
    name: 'Worli Sea Link Fog Zone',
    position: [19.0176, 72.8156],
    description: 'Prone to fog during monsoon.',
    safetyTip: '🌫️ Use fog lights. Maintain safe distance.',
    severity: 'high'
  },
  {
    id: 5,
    type: 'accident_hotspot',
    name: 'Eastern Express Highway - Ghatkopar',
    position: [19.0866, 72.9081],
    description: 'Busy highway with heavy traffic.',
    safetyTip: '⚠️ High traffic zone. Stay alert.',
    severity: 'high'
  },
  {
    id: 6,
    type: 'school_zone',
    name: 'Powai School Zone',
    position: [19.1176, 72.9060],
    description: 'School and college area.',
    safetyTip: '🏫 Children crossing. Be prepared to stop.',
    severity: 'medium'
  },
  {
    id: 7,
    type: 'sharp_turn',
    name: 'Aarey Colony Curves',
    position: [19.1450, 72.8750],
    description: 'Multiple sharp turns in forest area.',
    safetyTip: '🔄 Winding road. Use horn on blind turns.',
    severity: 'high'
  },
  {
    id: 8,
    type: 'poor_visibility',
    name: 'Bandra-Worli Sea Link Entry',
    position: [19.0330, 72.8190],
    description: 'Sudden light changes can affect visibility.',
    safetyTip: '🌫️ Adjust speed when entering/exiting.',
    severity: 'low'
  }
];
```

---

## Step 4: Adjust Zoom Level (Optional)

In `DangerMap.jsx`, line 77:
```javascript
zoom={13}  // Default zoom
```

- **Zoom 10-11**: See entire city
- **Zoom 12-13**: See neighborhood (default)
- **Zoom 14-15**: See street level
- **Zoom 16+**: Very close street view

---

## Quick Change Script

Want me to change it for you? Just tell me:
1. **Which city?** (e.g., Mumbai, Bangalore, Chennai)
2. **Do you want me to create sample danger zones?** (Yes/No)

I can update both files automatically!

---

## Pro Tips

### Finding Specific Locations
1. Go to Google Maps
2. Find the exact location (e.g., a specific intersection)
3. Right-click → Click coordinates
4. Use those coordinates in `position: [lat, lon]`

### Naming Conventions
- Use recognizable landmark names
- Include area/neighborhood for context
- Example: "Western Express Highway - Andheri" instead of just "Highway"

### Testing
After making changes:
1. Save the files
2. The dev server will auto-reload
3. Refresh your browser
4. The map should center on your new location!

---

## Need Help?

Just tell me your city and I'll update the coordinates for you! 🗺️
