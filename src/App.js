 import React, { useState } from 'react';
import MapView from './components/MapContainer';
import { getCoords } from './utils/api';
import './index.css';

function App() {
    const [source, setSource] = useState('');
    const [dest, setDest] = useState('');
    const [traffic, setTraffic] = useState('green'); // Default color
    const [route, setRoute] = useState({ start: null, end: null });

    const handleFindRoute = async () => {
        if (!source || !dest) {
            alert("Please enter both source and destination.");
            return;
        }

        const start = await getCoords(source);
        const end = await getCoords(dest);

        if (start && end) {
            setRoute({ start, end });
        } else {
            alert("City not found. Please check spelling or internet connection.");
        }
    };

    return (
        <div className="app-container">
            <header className="navbar">
                <div className="logo">Smart Route</div>
                <div className="controls">
                    <input 
                        type="text" 
                        placeholder="Source (e.g. Dehradun)" 
                        onChange={(e) => setSource(e.target.value)} 
                    />
                    <input 
                        type="text" 
                        placeholder="Destination (e.g. Delhi)" 
                        onChange={(e) => setDest(e.target.value)} 
                    />
                    <select onChange={(e) => setTraffic(e.target.value)}>
                        <option value="green">Low Traffic</option>
                        <option value="orange">Medium Traffic</option>
                        <option value="red">Heavy Traffic</option>
                    </select>
                    <button onClick={handleFindRoute}>Find Route</button>
                </div>
            </header>
            <main className="map-wrapper">
                {/* Passing trafficColor to MapView component */}
                <MapView start={route.start} end={route.end} trafficColor={traffic} />
            </main>
        </div>
    );
}

export default App;