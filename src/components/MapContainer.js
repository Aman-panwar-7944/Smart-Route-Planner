 import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine';

const RoutingControl = ({ start, end, trafficColor }) => {
  const map = useMap();
  const routingControlRef = useRef(null);  

  useEffect(() => {
    if (!map || !start || !end) return;

     
    if (routingControlRef.current) {
      try {
        map.removeControl(routingControlRef.current);
      } catch (e) {
        console.warn("Minor cleanup issue:", e);
      }
    }

   
    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(start.lat, start.lon),
        L.latLng(end.lat, end.lon)
      ],
      lineOptions: {
        styles: [{ color: trafficColor, weight: 6, opacity: 0.8 }]
      },
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false 
    });

    try {
      routingControl.addTo(map);
      routingControlRef.current = routingControl; // Store in ref
    } catch (e) {
      console.error("Routing error:", e);
    }

    
    return () => {
      if (routingControlRef.current && map) {
        try {
          map.removeControl(routingControlRef.current);
          routingControlRef.current = null;
        } catch (e) {
          // This catches the 'removeLayer' null error silently
        }
      }
    };
  }, [map, start, end, trafficColor]);

  return null;
};

const MapView = ({ start, end, trafficColor }) => {
  return (
    <div className="map-container-wrapper" style={{ height: '100%', width: '100%' }}>
      <MapContainer 
        center={[20.5937, 78.9629]} 
        zoom={5} 
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {start && end && (
          <RoutingControl start={start} end={end} trafficColor={trafficColor} />
        )}
      </MapContainer>
    </div>
  );
};

export default MapView;