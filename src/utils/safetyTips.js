// Weather condition to safety tip mapping

export const safetyTips = {
    // Rain conditions
    Rain: {
        icon: '🌧️',
        tips: [
            'Increase following distance to at least 4-5 seconds',
            'Reduce speed by 10-15 km/h below normal',
            'Turn on headlights for better visibility',
            'Avoid sudden braking or sharp turns',
            'Watch for hydroplaning on wet roads'
        ],
        severity: 'high'
    },
    Drizzle: {
        icon: '🌦️',
        tips: [
            'Roads may be slippery, especially at the start of rain',
            'Turn on windshield wipers',
            'Increase following distance',
            'Watch for reduced visibility'
        ],
        severity: 'medium'
    },

    // Fog and mist
    Mist: {
        icon: '🌫️',
        tips: [
            'Use low beam headlights, not high beams',
            'Reduce speed significantly',
            'Use fog lights if available',
            'Follow road markings carefully',
            'Increase following distance'
        ],
        severity: 'high'
    },
    Fog: {
        icon: '🌫️',
        tips: [
            'Use low beam headlights and fog lights',
            'Reduce speed to 40-50 km/h or slower',
            'Use windshield wipers',
            'Avoid overtaking',
            'Pull over safely if visibility is too poor'
        ],
        severity: 'critical'
    },

    // Clear weather
    Clear: {
        icon: '☀️',
        tips: [
            'Perfect driving conditions',
            'Wear sunglasses to reduce glare',
            'Stay hydrated on long drives',
            'Check tyre pressure in hot weather',
            'Maintain regular speed and following distance'
        ],
        severity: 'low'
    },

    // Clouds
    Clouds: {
        icon: '☁️',
        tips: [
            'Good driving conditions',
            'Be prepared for possible weather changes',
            'Maintain normal safety precautions'
        ],
        severity: 'low'
    },

    // Snow and ice
    Snow: {
        icon: '❄️',
        tips: [
            'Reduce speed to 30-40 km/h or slower',
            'Increase following distance to 8-10 seconds',
            'Brake gently to avoid skidding',
            'Avoid cruise control',
            'Clear all snow from windows and lights'
        ],
        severity: 'critical'
    },

    // Thunderstorm
    Thunderstorm: {
        icon: '⛈️',
        tips: [
            'Pull over safely if possible',
            'Avoid driving through flooded areas',
            'Turn on hazard lights if visibility is very poor',
            'Stay inside vehicle during lightning',
            'Reduce speed significantly'
        ],
        severity: 'critical'
    },

    // Extreme heat
    Haze: {
        icon: '🌡️',
        tips: [
            'Check tyre pressure before driving',
            'Ensure air conditioning is working',
            'Carry extra water',
            'Watch for heat mirages on roads',
            'Take breaks on long drives'
        ],
        severity: 'medium'
    },

    // Smoke
    Smoke: {
        icon: '💨',
        tips: [
            'Use headlights for visibility',
            'Reduce speed',
            'Use air recirculation in vehicle',
            'Avoid the area if possible',
            'Watch for emergency vehicles'
        ],
        severity: 'high'
    },

    // Dust
    Dust: {
        icon: '🌪️',
        tips: [
            'Reduce speed immediately',
            'Turn on headlights',
            'Pull over if visibility drops to zero',
            'Close windows and use air recirculation',
            'Do not stop on the roadway'
        ],
        severity: 'high'
    }
};

// Default tips for unknown conditions
export const defaultTips = {
    icon: '🚗',
    tips: [
        'Drive defensively',
        'Maintain safe following distance',
        'Obey speed limits',
        'Stay alert and focused',
        'Avoid distractions'
    ],
    severity: 'low'
};

// Get safety tips for a weather condition
export function getSafetyTips(weatherCondition) {
    if (!weatherCondition) return defaultTips;

    // Try exact match first
    if (safetyTips[weatherCondition]) {
        return safetyTips[weatherCondition];
    }

    // Try partial match
    const condition = weatherCondition.toLowerCase();
    for (const [key, value] of Object.entries(safetyTips)) {
        if (condition.includes(key.toLowerCase())) {
            return value;
        }
    }

    return defaultTips;
}
