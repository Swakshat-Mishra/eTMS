// src/components/PassCard.jsx
import React from "react";
import { IoReorderThreeOutline } from "react-icons/io5";
import { FaBell } from "react-icons/fa";
import tcsLogo from "../assets/tcs_logo.png";

const PassCard = ({
  view = "passcard",
  employeeDetails,
  onMenuToggle,
  onNotificationClick,
  onViewDetails,
  onViewQR,
}) => {
  const isQRView = view === "qr";

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const year = date.getFullYear();
    
    const getOrdinal = (n) => {
      const s = ['th', 'st', 'nd', 'rd'];
      const v = n % 100;
      return n + (s[(v - 20) % 10] || s[v] || s[0]);
    };
    
    return `${getOrdinal(day)} ${month}, ${year}`;
  };

  return (
    <div className={`pass-card ${isQRView ? "qr-view" : "pass-view"}`}>
      {/* Header */}
      <div className="header">
        <IoReorderThreeOutline className="menu-icon" onClick={onMenuToggle} />
        <span>Digital Bus Pass</span>
        <FaBell className="notif-icon" onClick={() => onNotificationClick && onNotificationClick()} />
      </div>

      {/* Scrollable Content Container */}
      <div className="scrollable-content">
        {/* Top Box - Route Info (same for both views) */}
        <div className="top-box">
          <div className="loc1">{employeeDetails.busStop}</div>
          <div className="dblarrow"><img src="./exchange.png" alt="Exchange Route" /></div>
          <div className="loc2">TCS Olympus</div>
          <div className="bottom-times">
            <span>Office In - {employeeDetails.officeIn}</span>
            <span>Office Out - {employeeDetails.officeOut}</span>
          </div>
        </div>

        {/* Middle Content - NO BUTTONS HERE NOW */}
        <div className="middle-box">
        {isQRView ? (
          <>
          <div className="structure">
          <div className="corner">
            <div className="details-card">
            <div className="card-header">Confirmed Bus Pass</div>
            <div className="qr-image">
              <img src="./qr.png" alt="QR Code" />
            </div>

            </div>
           </div> 
           <div className="btnAlign">
            <button className="view-details-btn" onClick={onViewDetails}>
          View Details
        </button>
           </div>
          </div>
          </>
        ) : (
          <>
            <div className="structure">
            <div className="corner">
            <div className="details-grid">
            <div className="card-header">Confirmed Bus Pass</div>
              <div className="detail-row">
                <span>Name</span>
                <span>Employee ID</span>
              </div>
              <div className="detail-row">
                <span>{employeeDetails.name}</span>
                <span>{employeeDetails.empId}</span>
              </div>
              <div className="detail-row">
                <span>Bus Stop Name</span>
                <span>Route Type</span>
              </div>
              <div className="detail-row">
                <span>{employeeDetails.busStop}</span>
                <span>Both</span>
              </div>
              <div className="detail-row">
                <span>Start Date</span>
                <span>End Date</span>
              </div>
              <div className="detail-row">
                <span>{formatDate(employeeDetails.startDate)}</span>
                <span>{formatDate(employeeDetails.endDate)}</span>
              </div>
              <div className="route-text">Route: {employeeDetails.route}</div>
              </div>
            </div>
            <div className="btnAlign">
              <button className="view-qr-btn" onClick={onViewQR}>
          View QR
        </button>
            </div>
            </div>
          </>
        )}
      </div>
      </div>
      {/* TCS Logo */}
      <div className="tcs-logo">
        <img src={tcsLogo} alt="TCS Logo" />
      </div>
    </div>
  );
};

export default PassCard;
