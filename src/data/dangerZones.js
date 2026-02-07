// Multi-city danger zone data
// Each city has its own set of danger zones

export const cityData = {
    delhi: {
        name: 'Delhi',
        center: [28.6139, 77.2090],
        zoom: 12,
        dangerZones: [
            {
                id: 'delhi-1',
                type: 'accident_hotspot',
                name: 'Ring Road - ITO Junction',
                position: [28.6289, 77.2420],
                description: 'High accident frequency zone. Multiple collisions reported.',
                safetyTip: '⚠️ Reduce speed to 40 km/h. Watch for sudden lane changes.',
                severity: 'high'
            },
            {
                id: 'delhi-2',
                type: 'school_zone',
                name: 'Connaught Place School Area',
                position: [28.6315, 77.2167],
                description: 'Active school zone with heavy pedestrian traffic.',
                safetyTip: '🏫 School zone. Speed limit 20 km/h during school hours (7 AM - 4 PM).',
                severity: 'medium'
            },
            {
                id: 'delhi-3',
                type: 'sharp_turn',
                name: 'Mehrauli-Gurgaon Road Curve',
                position: [28.5244, 77.1855],
                description: 'Sharp curve with limited visibility.',
                safetyTip: '🔄 Sharp turn ahead. Reduce speed and use horn.',
                severity: 'high'
            },
            {
                id: 'delhi-4',
                type: 'poor_visibility',
                name: 'Yamuna Expressway Fog Zone',
                position: [28.5355, 77.3910],
                description: 'Area prone to heavy fog during winter mornings.',
                safetyTip: '🌫️ Poor visibility area. Use fog lights and maintain safe distance.',
                severity: 'high'
            },
            {
                id: 'delhi-5',
                type: 'accident_hotspot',
                name: 'Outer Ring Road - Vikaspuri',
                position: [28.6409, 77.0615],
                description: 'Busy intersection with frequent rear-end collisions.',
                safetyTip: '⚠️ High traffic zone. Maintain 3-second following distance.',
                severity: 'high'
            },
            {
                id: 'delhi-6',
                type: 'school_zone',
                name: 'Dwarka School Zone',
                position: [28.5921, 77.0460],
                description: 'Multiple schools in residential area.',
                safetyTip: '🏫 Children crossing. Be prepared to stop.',
                severity: 'medium'
            }
        ]
    },

    mumbai: {
        name: 'Mumbai',
        center: [19.0760, 72.8777],
        zoom: 12,
        dangerZones: [
            {
                id: 'mumbai-1',
                type: 'accident_hotspot',
                name: 'Western Express Highway - Andheri',
                position: [19.1197, 72.8464],
                description: 'High-speed highway with frequent accidents.',
                safetyTip: '⚠️ Maintain lane discipline. Speed limit 80 km/h.',
                severity: 'high'
            },
            {
                id: 'mumbai-2',
                type: 'school_zone',
                name: 'Bandra School Area',
                position: [19.0596, 72.8295],
                description: 'Multiple schools in the area.',
                safetyTip: '🏫 School zone. Speed limit 20 km/h during school hours.',
                severity: 'medium'
            },
            {
                id: 'mumbai-3',
                type: 'sharp_turn',
                name: 'Marine Drive Curve',
                position: [18.9432, 72.8236],
                description: 'Sharp curve along the coastline.',
                safetyTip: '🔄 Sharp turn ahead. Reduce speed.',
                severity: 'medium'
            },
            {
                id: 'mumbai-4',
                type: 'poor_visibility',
                name: 'Worli Sea Link Fog Zone',
                position: [19.0176, 72.8156],
                description: 'Prone to fog during monsoon season.',
                safetyTip: '🌫️ Use fog lights. Maintain safe distance.',
                severity: 'high'
            },
            {
                id: 'mumbai-5',
                type: 'accident_hotspot',
                name: 'Eastern Express Highway - Ghatkopar',
                position: [19.0866, 72.9081],
                description: 'Busy highway with heavy traffic.',
                safetyTip: '⚠️ High traffic zone. Stay alert.',
                severity: 'high'
            },
            {
                id: 'mumbai-6',
                type: 'sharp_turn',
                name: 'Aarey Colony Curves',
                position: [19.1450, 72.8750],
                description: 'Multiple sharp turns in forest area.',
                safetyTip: '🔄 Winding road. Use horn on blind turns.',
                severity: 'high'
            }
        ]
    },

    bangalore: {
        name: 'Bangalore',
        center: [12.9716, 77.5946],
        zoom: 12,
        dangerZones: [
            {
                id: 'bangalore-1',
                type: 'accident_hotspot',
                name: 'Outer Ring Road - Silk Board',
                position: [12.9165, 77.6229],
                description: 'Notorious traffic bottleneck with frequent accidents.',
                safetyTip: '⚠️ Heavy congestion. Maintain safe distance.',
                severity: 'high'
            },
            {
                id: 'bangalore-2',
                type: 'school_zone',
                name: 'Koramangala School Area',
                position: [12.9352, 77.6245],
                description: 'Multiple educational institutions.',
                safetyTip: '🏫 School zone. Speed limit 20 km/h during peak hours.',
                severity: 'medium'
            },
            {
                id: 'bangalore-3',
                type: 'sharp_turn',
                name: 'Nandi Hills Road Hairpin',
                position: [13.3703, 77.6838],
                description: 'Steep hairpin bends on hill road.',
                safetyTip: '🔄 Sharp hairpin turns. Use lower gear.',
                severity: 'high'
            },
            {
                id: 'bangalore-4',
                type: 'poor_visibility',
                name: 'Hebbal Flyover Fog Zone',
                position: [13.0358, 77.5970],
                description: 'Morning fog common during winter.',
                safetyTip: '🌫️ Reduced visibility. Use headlights.',
                severity: 'medium'
            },
            {
                id: 'bangalore-5',
                type: 'accident_hotspot',
                name: 'Hosur Road - Electronic City',
                position: [12.8456, 77.6603],
                description: 'High-speed corridor with frequent accidents.',
                safetyTip: '⚠️ Speed limit 60 km/h. Watch for lane changes.',
                severity: 'high'
            },
            {
                id: 'bangalore-6',
                type: 'school_zone',
                name: 'Whitefield School Zone',
                position: [12.9698, 77.7499],
                description: 'School zone in IT corridor.',
                safetyTip: '🏫 Children present. Drive slowly.',
                severity: 'medium'
            }
        ]
    },

    chennai: {
        name: 'Chennai',
        center: [13.0827, 80.2707],
        zoom: 12,
        dangerZones: [
            {
                id: 'chennai-1',
                type: 'accident_hotspot',
                name: 'OMR - Thoraipakkam Junction',
                position: [12.9395, 80.2341],
                description: 'High-speed IT corridor with frequent accidents.',
                safetyTip: '⚠️ Speed limit 60 km/h. Heavy IT traffic during peak hours.',
                severity: 'high'
            },
            {
                id: 'chennai-2',
                type: 'school_zone',
                name: 'T. Nagar School Area',
                position: [13.0418, 80.2341],
                description: 'Dense school zone in commercial area.',
                safetyTip: '🏫 School zone. Speed limit 20 km/h.',
                severity: 'medium'
            },
            {
                id: 'chennai-3',
                type: 'sharp_turn',
                name: 'ECR Beach Road Curves',
                position: [12.8499, 80.2446],
                description: 'Coastal road with sharp curves.',
                safetyTip: '🔄 Sharp coastal turns. Watch for sand on road.',
                severity: 'medium'
            },
            {
                id: 'chennai-4',
                type: 'poor_visibility',
                name: 'Marina Beach Mist Zone',
                position: [13.0499, 80.2824],
                description: 'Sea mist reduces visibility during early mornings.',
                safetyTip: '🌫️ Coastal mist. Use headlights and reduce speed.',
                severity: 'medium'
            },
            {
                id: 'chennai-5',
                type: 'accident_hotspot',
                name: 'Anna Salai - Guindy',
                position: [13.0067, 80.2206],
                description: 'Busy arterial road with heavy traffic.',
                safetyTip: '⚠️ High traffic density. Stay in lane.',
                severity: 'high'
            },
            {
                id: 'chennai-6',
                type: 'poor_visibility',
                name: 'GST Road Fog Zone',
                position: [12.9833, 80.2167],
                description: 'Industrial area with occasional fog.',
                safetyTip: '🌫️ Use fog lights during early morning.',
                severity: 'low'
            }
        ]
    },

    hyderabad: {
        name: 'Hyderabad',
        center: [17.3850, 78.4867],
        zoom: 12,
        dangerZones: [
            {
                id: 'hyderabad-1',
                type: 'accident_hotspot',
                name: 'Outer Ring Road - Gachibowli',
                position: [17.4399, 78.3489],
                description: 'High-speed expressway with frequent accidents.',
                safetyTip: '⚠️ Speed limit 80 km/h. Watch for sudden braking.',
                severity: 'high'
            },
            {
                id: 'hyderabad-2',
                type: 'school_zone',
                name: 'Banjara Hills School Area',
                position: [17.4239, 78.4738],
                description: 'Premium residential area with multiple schools.',
                safetyTip: '🏫 School zone. Children crossing frequently.',
                severity: 'medium'
            },
            {
                id: 'hyderabad-3',
                type: 'sharp_turn',
                name: 'Necklace Road Curves',
                position: [17.4126, 78.4675],
                description: 'Lakeside road with sharp curves.',
                safetyTip: '🔄 Sharp turns along Hussain Sagar. Reduce speed.',
                severity: 'medium'
            },
            {
                id: 'hyderabad-4',
                type: 'poor_visibility',
                name: 'Shamshabad Airport Road Fog',
                position: [17.2403, 78.4294],
                description: 'Open area prone to fog during winter.',
                safetyTip: '🌫️ Fog common in winter mornings. Use fog lights.',
                severity: 'high'
            },
            {
                id: 'hyderabad-5',
                type: 'accident_hotspot',
                name: 'PVNR Expressway - Mehdipatnam',
                position: [17.3932, 78.4378],
                description: 'Busy flyover with lane merging issues.',
                safetyTip: '⚠️ Complex lane merging. Signal early.',
                severity: 'high'
            },
            {
                id: 'hyderabad-6',
                type: 'school_zone',
                name: 'Kukatpally School Zone',
                position: [17.4849, 78.3914],
                description: 'Residential area with schools and colleges.',
                safetyTip: '🏫 Student area. Drive cautiously.',
                severity: 'medium'
            }
        ]
    },

    pune: {
        name: 'Pune',
        center: [18.5204, 73.8567],
        zoom: 12,
        dangerZones: [
            {
                id: 'pune-1',
                type: 'accident_hotspot',
                name: 'Mumbai-Pune Expressway - Khandala',
                position: [18.7465, 73.3840],
                description: 'High-speed expressway with steep gradients.',
                safetyTip: '⚠️ Speed limit 80 km/h. Watch for sudden weather changes.',
                severity: 'high'
            },
            {
                id: 'pune-2',
                type: 'school_zone',
                name: 'Koregaon Park School Area',
                position: [18.5362, 73.8958],
                description: 'Upscale area with multiple schools.',
                safetyTip: '🏫 School zone. Speed limit 20 km/h.',
                severity: 'medium'
            },
            {
                id: 'pune-3',
                type: 'sharp_turn',
                name: 'Katraj Ghat Hairpins',
                position: [18.4467, 73.8612],
                description: 'Steep ghat section with multiple hairpin bends.',
                safetyTip: '🔄 Steep hairpins. Use engine braking.',
                severity: 'high'
            },
            {
                id: 'pune-4',
                type: 'poor_visibility',
                name: 'Lonavala Fog Zone',
                position: [18.7537, 73.4087],
                description: 'Hill station area with frequent fog.',
                safetyTip: '🌫️ Heavy fog common. Use low beam headlights.',
                severity: 'high'
            },
            {
                id: 'pune-5',
                type: 'accident_hotspot',
                name: 'Katraj Tunnel',
                position: [18.4486, 73.8594],
                description: 'Tunnel with sudden light changes.',
                safetyTip: '⚠️ Remove sunglasses before entering. Maintain speed.',
                severity: 'medium'
            },
            {
                id: 'pune-6',
                type: 'school_zone',
                name: 'Aundh School Zone',
                position: [18.5590, 73.8078],
                description: 'Residential area with schools.',
                safetyTip: '🏫 School traffic during peak hours.',
                severity: 'medium'
            }
        ]
    }
};

// Map marker icons configuration (same as before)
export const markerConfig = {
    accident_hotspot: {
        icon: '⚠️',
        color: '#ef4444',
        label: 'Accident Hotspot'
    },
    school_zone: {
        icon: '🏫',
        color: '#f59e0b',
        label: 'School Zone'
    },
    sharp_turn: {
        icon: '🔄',
        color: '#8b5cf6',
        label: 'Sharp Turn'
    },
    poor_visibility: {
        icon: '🌫️',
        color: '#64748b',
        label: 'Poor Visibility'
    }
};

// Get list of available cities
export const getCityList = () => {
    return Object.keys(cityData).map(key => ({
        id: key,
        name: cityData[key].name
    }));
};
