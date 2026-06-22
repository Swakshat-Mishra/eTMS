// src/components/SideMenu.jsx
import React from "react";
import { MdHome, MdDirectionsBus, MdLogout } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import useEmployeeDetails from "../hooks/useEmployeeDetails";

const SideMenu = ({ onClose, onShowStatus, onApplyPass, onBackToHome }) => {
  const { employeeDetails } = useEmployeeDetails();

  return (
    // overlay
    <div className="side-menu-overlay" onClick={onClose}>
      {/* actual menu */}
      <div
        className="side-menu"
        onClick={(e) => e.stopPropagation()} // prevent overlay click
      >
        <div className="name-display">Hi, {employeeDetails.name}</div>

        <div className="menu-buttons">
          <div className="menu-btn" onClick={onBackToHome}>
            <MdHome className="menu-icon" />
            <span>Home</span>
          </div>

          <div className="menu-btn" onClick={onApplyPass}>
            <MdDirectionsBus className="menu-icon" />
            <span>Apply Bus Pass</span>
          </div>

          <div className="menu-btn" onClick={onShowStatus}>
            <FaRegEdit className="menu-icon" />
            <span>Buspass Request Status</span>
          </div>

          <div className="menu-btn" onClick={onBackToHome}>
            <IoSettingsSharp className="menu-icon" />
            <span>Back To Home Page</span>
          </div>

          <div className="menu-btn" onClick={onClose}>
            <MdLogout className="menu-icon" />
            <span>Logout</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SideMenu;
