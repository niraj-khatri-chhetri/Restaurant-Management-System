// components/Map/GoogleMapModal.tsx
import React, { useState } from 'react';
import { GoogleMap, useLoadScript, Marker } from '@react-google-maps/api';

interface Props {
  onClose: () => void;
  onSelect: (lat: string, lng: string) => void;
  defaultLat: number;
  defaultLng: number;
}

const containerStyle = {
  width: '100%',
  height: '100%',
};

const GoogleMapModal: React.FC<Props> = ({
  onClose,
  onSelect,
  defaultLat,
  defaultLng,
}) => {
  const [selected, setSelected] = useState({
    lat: defaultLat,
    lng: defaultLng,
  });

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_API_KEY || '', // or process.env...
  });

  const handleMapClick = (e: google.maps.MapMouseEvent) => {
    if (e.latLng) {
      const lat = e.latLng.lat();
      const lng = e.latLng.lng();
      setSelected({ lat, lng });
      onSelect(lat.toString(), lng.toString());
      onClose();
    }
  };

  if (loadError) return <div>Error loading map</div>;
  if (!isLoaded) return <div>Loading...</div>;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="relative bg-white w-full max-w-4xl h-[80vh] rounded shadow-lg overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-10 bg-white text-gray-700 p-1 px-2 rounded"
        >
          Close
        </button>
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={selected}
          zoom={13}
          onClick={handleMapClick}
        >
          <Marker position={selected} />
        </GoogleMap>
      </div>
    </div>
  );
};

export default GoogleMapModal;
