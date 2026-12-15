import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Fix default Leaflet marker icon paths in Vite builds
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

function RecenterMap({ lat, lon }) {
  const map = useMap();
  useEffect(() => {
    map.setView([lat, lon], 11);
  }, [lat, lon, map]);
  return null;
}

export default function DestinationMap({ destination }) {
  const position = [destination.latitude, destination.longitude];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 px-4 py-3 sm:px-5 dark:border-slate-800">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Location Map
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {destination.latitude}°N, {destination.longitude}°E • Elevation {destination.elevation.toLocaleString()} m
        </p>
      </div>

      <div className="h-64 w-full z-0">
        <MapContainer
          center={position}
          zoom={11}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <RecenterMap lat={destination.latitude} lon={destination.longitude} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>
              <strong>{destination.name}</strong>
              <br />
              {destination.region} ({destination.elevation} m)
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}