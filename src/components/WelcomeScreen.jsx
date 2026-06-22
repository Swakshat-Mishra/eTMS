// src/components/WelcomeScreen.jsx
import React, { useState, useEffect } from 'react';
import ServiceSelection from './ServiceSelection';
import PopupOverlay from './PopupOverlay';
import '../App.css'; 


const WelcomeScreen = ({ onServiceSelect }) => {
  const [showPopup, setShowPopup] = useState(false);

  const handleBusServiceSelect = () => {
    setShowPopup(true);
    setTimeout(() => {
      setShowPopup(false);
      onServiceSelect();
    }, 80);
  };

  return (
    <div className="welcome-screen">
      <div className="welcome-header">
        <span>Welcome To</span>
        <span>
          <b style={{ marginRight: '-5px' }}>TCS e</b>
          <b>TMS</b>
        </span>
      </div>
      <div className="select-text">PLEASE SELECT YOUR SERVICE</div>
      <ServiceSelection onBusSelect={handleBusServiceSelect} />
      {showPopup && <PopupOverlay />}
    </div>
  );
};

export default WelcomeScreen;
