// src/components/ServiceSelection.jsx
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBus, faCar, faLocationDot } from '@fortawesome/free-solid-svg-icons';

const ServiceSelection = ({ onBusSelect }) => {
  return (
    <div className="service-selection">
      <div className="service-option bus-service" onClick={onBusSelect}>
        {/* <FontAwesomeIcon icon={faBus} /> */}
        <span>Bus Services</span>
      </div>
      <div className="service-option">
        {/* <FontAwesomeIcon icon={faCar} /> */}
        <span>Cab Services</span>
      </div>
      <div className="service-option">
        {/* <FontAwesomeIcon icon={faLocationDot} /> */}
        <span>Geocode Yourself</span>
      </div>
    </div>
  );
};

export default ServiceSelection;
