import React, { useState, useEffect, useRef } from 'react';
import './SafetyCheck.css';

const CHECKLIST_ITEMS = [
    { id: 1, text: 'Seatbelt fastened', icon: '🔒' },
    { id: 2, text: 'Phone on Do Not Disturb or Silent', icon: '📱' },
    { id: 3, text: 'Well-rested and alert', icon: '😊' },
    { id: 4, text: 'Not under influence of alcohol or drugs', icon: '🚫' },
    { id: 5, text: 'Vehicle mirrors adjusted properly', icon: '🪞' },
    { id: 6, text: 'Headlights and signals working', icon: '💡' },
];

function SafetyCheck() {
    const [checkedItems, setCheckedItems] = useState({});
    const [testState, setTestState] = useState('idle'); // idle, waiting, ready, clicked
    const [reactionTime, setReactionTime] = useState(null);
    const [testHistory, setTestHistory] = useState([]);
    const [startTime, setStartTime] = useState(null);
    const timeoutRef = useRef(null);

    const allChecked = CHECKLIST_ITEMS.every(item => checkedItems[item.id]);
    const checkedCount = Object.values(checkedItems).filter(Boolean).length;

    const handleCheckboxChange = (id) => {
        setCheckedItems(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const startReactionTest = () => {
        setTestState('waiting');
        setReactionTime(null);

        // Random delay between 2-5 seconds
        const delay = Math.random() * 3000 + 2000;

        timeoutRef.current = setTimeout(() => {
            setTestState('ready');
            setStartTime(Date.now());
        }, delay);
    };

    const handleTestClick = () => {
        if (testState === 'waiting') {
            // Clicked too early
            clearTimeout(timeoutRef.current);
            setTestState('idle');
            setReactionTime('too-early');
        } else if (testState === 'ready') {
            // Correct click
            const time = Date.now() - startTime;
            setReactionTime(time);
            setTestHistory(prev => [...prev, time].slice(-5)); // Keep last 5
            setTestState('clicked');
        }
    };

    const resetTest = () => {
        clearTimeout(timeoutRef.current);
        setTestState('idle');
        setReactionTime(null);
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const getReactionFeedback = (time) => {
        if (time < 250) return { text: 'Excellent! Lightning-fast reflexes! 🚀', emoji: '🌟', color: '#10b981' };
        if (time < 400) return { text: 'Great reaction time! You\'re alert and ready.', emoji: '✅', color: '#10b981' };
        if (time < 600) return { text: 'Good reaction time. You\'re doing well!', emoji: '👍', color: '#10b981' };
        if (time < 800) return { text: 'Average reaction time. Stay focused.', emoji: '⚠️', color: '#f59e0b' };
        if (time < 1000) return { text: 'Slower than average. Consider taking a break.', emoji: '⚠️', color: '#f59e0b' };
        return { text: 'Slow reaction time. Please rest before driving.', emoji: '🛑', color: '#ef4444' };
    };

    const averageReactionTime = testHistory.length > 0
        ? Math.round(testHistory.reduce((a, b) => a + b, 0) / testHistory.length)
        : null;

    return (
        <div className="safety-check-page page">
            <div className="container">
                <div className="page-header">
                    <h1>✅ Driver Safety Check</h1>
                    <p>Complete your pre-drive checklist and test your readiness</p>
                </div>

                {/* Safety Checklist */}
                <div className="checklist-card card">
                    <div className="card-header">
                        <h3>Pre-Drive Safety Checklist</h3>
                        <div className="progress-badge">
                            {checkedCount} / {CHECKLIST_ITEMS.length} Complete
                        </div>
                    </div>

                    <div className="checklist-items">
                        {CHECKLIST_ITEMS.map(item => (
                            <label key={item.id} className="checklist-item">
                                <input
                                    type="checkbox"
                                    checked={checkedItems[item.id] || false}
                                    onChange={() => handleCheckboxChange(item.id)}
                                    className="checkbox-input"
                                />
                                <span className="checkbox-custom"></span>
                                <span className="item-icon">{item.icon}</span>
                                <span className="item-text">{item.text}</span>
                            </label>
                        ))}
                    </div>

                    {allChecked && (
                        <div className="checklist-complete">
                            <div className="complete-icon">🎉</div>
                            <h4>Great! You're ready for the road.</h4>
                            <p>All safety checks completed. Now test your reaction time below.</p>
                        </div>
                    )}

                    {!allChecked && checkedCount > 0 && (
                        <div className="checklist-warning">
                            <strong>⚠️ Important:</strong> Please complete all safety checks before driving.
                        </div>
                    )}
                </div>

                {/* Reaction Time Test */}
                <div className="reaction-test-card card">
                    <div className="card-header">
                        <h3>⚡ Reaction Time Test</h3>
                    </div>

                    <p className="test-description">
                        Test your alertness and reaction speed. Click the box as soon as it turns green!
                    </p>

                    <div className="test-container">
                        {testState === 'idle' && (
                            <div className="test-idle">
                                <button className="btn btn-primary btn-lg" onClick={startReactionTest}>
                                    Start Test
                                </button>
                                <p className="test-hint">Click to begin. Wait for the green signal!</p>
                            </div>
                        )}

                        {testState === 'waiting' && (
                            <div
                                className="test-waiting"
                                onClick={handleTestClick}
                            >
                                <div className="waiting-content">
                                    <div className="waiting-spinner"></div>
                                    <p>Wait for green...</p>
                                </div>
                            </div>
                        )}

                        {testState === 'ready' && (
                            <div
                                className="test-ready"
                                onClick={handleTestClick}
                            >
                                <div className="ready-content">
                                    <h2>CLICK NOW!</h2>
                                </div>
                            </div>
                        )}

                        {testState === 'clicked' && reactionTime !== 'too-early' && (
                            <div className="test-result">
                                <div className="result-time">{reactionTime}ms</div>
                                {(() => {
                                    const feedback = getReactionFeedback(reactionTime);
                                    return (
                                        <>
                                            <div className="result-emoji" style={{ color: feedback.color }}>
                                                {feedback.emoji}
                                            </div>
                                            <div className="result-feedback" style={{ color: feedback.color }}>
                                                {feedback.text}
                                            </div>
                                        </>
                                    );
                                })()}
                                <button className="btn btn-secondary" onClick={resetTest}>
                                    Test Again
                                </button>
                            </div>
                        )}

                        {reactionTime === 'too-early' && (
                            <div className="test-result test-failed">
                                <div className="result-emoji">❌</div>
                                <div className="result-feedback">
                                    Too early! Wait for the green signal.
                                </div>
                                <button className="btn btn-secondary" onClick={resetTest}>
                                    Try Again
                                </button>
                            </div>
                        )}
                    </div>

                    {testHistory.length > 0 && (
                        <div className="test-stats">
                            <h4>Your Statistics</h4>
                            <div className="stats-grid">
                                <div className="stat-item">
                                    <div className="stat-label">Tests Taken</div>
                                    <div className="stat-value">{testHistory.length}</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-label">Average Time</div>
                                    <div className="stat-value">{averageReactionTime}ms</div>
                                </div>
                                <div className="stat-item">
                                    <div className="stat-label">Best Time</div>
                                    <div className="stat-value">{Math.min(...testHistory)}ms</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Final Recommendation */}
                {allChecked && testHistory.length > 0 && (
                    <div className="final-recommendation card">
                        <h3>📋 Final Assessment</h3>
                        {averageReactionTime < 600 ? (
                            <div className="recommendation-good">
                                <div className="rec-icon">✅</div>
                                <div>
                                    <h4>You're Good to Go!</h4>
                                    <p>
                                        All safety checks completed and your reaction time is good.
                                        Drive safely and stay alert on the road.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="recommendation-warning">
                                <div className="rec-icon">⚠️</div>
                                <div>
                                    <h4>Consider Resting</h4>
                                    <p>
                                        Your reaction time suggests you may be tired. Consider taking a break,
                                        having some coffee, or postponing your trip if possible.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default SafetyCheck;
