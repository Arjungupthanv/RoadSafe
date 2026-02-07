import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { cityData, markerConfig, getCityList } from '../data/dangerZones';
import './DangerMap.css';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create custom marker icons
const createCustomIcon = (type) => {
    const config = markerConfig[type];
    return L.divIcon({
        className: 'custom-marker',
        html: `<div class="marker-pin" style="background-color: ${config.color}">
             <span class="marker-icon">${config.icon}</span>
           </div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 40],
        popupAnchor: [0, -40]
    });
};

// Component to update map view when city changes
function ChangeMapView({ center, zoom }) {
    const map = useMap();
    map.setView(center, zoom);
    return null;
}

function DangerMap() {
    const [selectedCity, setSelectedCity] = useState('delhi');
    const [selectedType, setSelectedType] = useState('all');

    const cities = getCityList();
    const currentCityData = cityData[selectedCity];
    const dangerZones = currentCityData.dangerZones;

    const filteredZones = selectedType === 'all'
        ? dangerZones
        : dangerZones.filter(zone => zone.type === selectedType);

    const handleCityChange = (e) => {
        setSelectedCity(e.target.value);
        setSelectedType('all'); // Reset filter when changing city
    };

    return (
        <div className="danger-map-page page">
            <div className="container">
                <div className="page-header">
                    <h1>🗺️ Danger Zone Map</h1>
                    <p>Explore accident-prone areas and road hazards across India</p>
                </div>

                {/* City Selector */}
                <div className="city-selector card">
                    <div className="selector-header">
                        <h3>📍 Select City</h3>
                        <select
                            value={selectedCity}
                            onChange={handleCityChange}
                            className="city-dropdown"
                        >
                            {cities.map(city => (
                                <option key={city.id} value={city.id}>
                                    {city.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <p className="city-info">
                        Showing {filteredZones.length} danger zone{filteredZones.length !== 1 ? 's' : ''} in {currentCityData.name}
                    </p>
                </div>

                {/* Type Filters */}
                <div className="map-controls card">
                    <h3>Filter by Type</h3>
                    <div className="filter-buttons">
                        <button
                            className={`filter-btn ${selectedType === 'all' ? 'active' : ''}`}
                            onClick={() => setSelectedType('all')}
                        >
                            All Zones ({dangerZones.length})
                        </button>
                        {Object.entries(markerConfig).map(([type, config]) => {
                            const count = dangerZones.filter(z => z.type === type).length;
                            return (
                                <button
                                    key={type}
                                    className={`filter-btn ${selectedType === type ? 'active' : ''}`}
                                    onClick={() => setSelectedType(type)}
                                    style={{ borderColor: config.color }}
                                >
                                    <span className="filter-icon">{config.icon}</span>
                                    {config.label} ({count})
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Map Container */}
                <div className="map-container card">
                    <MapContainer
                        center={currentCityData.center}
                        zoom={currentCityData.zoom}
                        style={{ height: '600px', width: '100%', borderRadius: '1rem' }}
                    >
                        <ChangeMapView center={currentCityData.center} zoom={currentCityData.zoom} />
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        {filteredZones.map((zone) => (
                            <Marker
                                key={zone.id}
                                position={zone.position}
                                icon={createCustomIcon(zone.type)}
                            >
                                <Popup>
                                    <div className="marker-popup">
                                        <h4>{zone.name}</h4>
                                        <p className="popup-description">{zone.description}</p>
                                        <div className={`safety-tip severity-${zone.severity}`}>
                                            <strong>Safety Tip:</strong>
                                            <p>{zone.safetyTip}</p>
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </div>

                {/* Legend */}
                <div className="map-legend card">
                    <h3>Map Legend</h3>
                    <div className="legend-grid">
                        {Object.entries(markerConfig).map(([type, config]) => (
                            <div key={type} className="legend-item">
                                <div className="legend-marker" style={{ backgroundColor: config.color }}>
                                    <span>{config.icon}</span>
                                </div>
                                <div className="legend-text">
                                    <strong>{config.label}</strong>
                                    <p>
                                        {type === 'accident_hotspot' && 'Areas with high accident frequency'}
                                        {type === 'school_zone' && 'School zones with pedestrian traffic'}
                                        {type === 'sharp_turn' && 'Sharp curves and hairpin turns'}
                                        {type === 'poor_visibility' && 'Areas with limited visibility'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Info Box */}
                <div className="info-box card">
                    <h3>📍 About This Map</h3>
                    <p>
                        This interactive map displays known danger zones and accident-prone areas across major Indian cities.
                        Click on any marker to view detailed safety information and recommendations.
                    </p>
                    <p>
                        <strong>Available Cities:</strong> Delhi, Mumbai, Bangalore, Chennai, Hyderabad, Pune
                    </p>
                    <p>
                        <strong>Note:</strong> This is sample data for demonstration. In a production
                        environment, this would be populated with real accident data from traffic
                        authorities and user-reported hazards.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default DangerMap;
