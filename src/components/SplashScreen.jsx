// src/components/SplashScreen.jsx
import React from 'react';
import Loader from './Loader';

const SplashScreen = () => {
  return (
    <>
      <div className="main-container">
        <img 
          src="../assets/firstpage.png" 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      
    </>
  );
};

export default SplashScreen;
