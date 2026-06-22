// src/components/PopupOverlay.jsx
import React, { useEffect, useState } from 'react';

const PopupOverlay = ({ onClose }) => {
  const [showInner, setShowInner] = useState(false);

  useEffect(() => {
    setShowInner(true);
  }, []);

  return (
    <div className="popup-overlay">
      <div
        className={`inner-popup ${showInner ? 'show' : ''}`}
        onClick={() => {
          setShowInner(false);
          setTimeout(() => onClose && onClose(), 200); // small fade-out if you like
        }}
      >
        <img
          src="./popUp.jpg"
          alt="Popup"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '10px',
          }}
        />
      </div>
    </div>
  );
};

export default PopupOverlay;
