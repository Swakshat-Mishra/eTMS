// src/App.jsx
import React, { useState, useEffect } from "react";
import SplashScreen from "./components/SplashScreen";
import WelcomeScreen from "./components/WelcomeScreen";
import PassCard from "./components/PassCard";
import SideMenu from "./components/SideMenu";
import RequestStatus from "./components/RequestStatus";
import EmployeeForm from "./components/EmployeeForm";
import SuccessMessage from "./components/SuccessMessage";
import PopupOverlay from "./components/PopupOverlay";
import useEmployeeDetails from "./hooks/useEmployeeDetails";

function App() {
  const [currentScreen, setCurrentScreen] = useState("splash"); // splash -> welcome -> passcard
  const [viewMode, setViewMode] = useState("passcard"); // 'passcard' or 'qr'
  const [showMenu, setShowMenu] = useState(false);
  const [showStatus, setShowStatus] = useState(false);
  const [showNotificationForm, setShowNotificationForm] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showPopup, setShowPopup] = useState(false); // popup above passcard
  const { employeeDetails, updateEmployeeDetails } = useEmployeeDetails();

  // Splash for 3 seconds, then welcome
  useEffect(() => {
    if (currentScreen === "splash") {
      const timer = setTimeout(() => setCurrentScreen("welcome"), 3000);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  // When user selects Bus Service on welcome
  const handleServiceSelect = () => {
    setCurrentScreen("passcard"); // directly show passcard
    setShowPopup(true);           // show popup image on top
  };

  const handleApplyPass = () => {
    setShowMenu(false);
    // your existing "already exists" popup logic could go here
  };

  const handleShowStatus = () => {
    setShowStatus(true);
    setShowMenu(false);
  };

  const handleBackToHome = () => {
    setCurrentScreen("welcome");
    setShowMenu(false);
  };

  const handleSaveDetails = (formData) => {
    updateEmployeeDetails(formData);
    setShowNotificationForm(false);
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 2000);
  };

  // Status screen replaces everything while open
  if (showStatus) {
    return <RequestStatus onBack={() => setShowStatus(false)} />;
  }

  return (
    <div className="app">
      {/* Splash screen */}
      {currentScreen === "splash" && <SplashScreen />}

      {/* Welcome screen */}
      {currentScreen === "welcome" && (
        <WelcomeScreen onServiceSelect={handleServiceSelect} />
      )}

      {/* Pass page (QR + details) */}
      {currentScreen === "passcard" && (
        <>
          <PassCard
            view={viewMode}
            employeeDetails={employeeDetails}
            onMenuToggle={() => setShowMenu(!showMenu)}
            onNotificationClick={() => setShowNotificationForm(true)}
            onViewDetails={() => setViewMode("passcard")}
            onViewQR={() => setViewMode("qr")}
          />

          {/* Side menu overlay */}
          {showMenu && (
            <SideMenu
              onClose={() => setShowMenu(false)}
              onApplyPass={handleApplyPass}
              onShowStatus={handleShowStatus}
              onBackToHome={handleBackToHome}
            />
          )}

          {/* Employee details form */}
          {showNotificationForm && (
            <EmployeeForm
              onClose={() => setShowNotificationForm(false)}
              onSave={handleSaveDetails}
              initialData={employeeDetails}
            />
          )}

          {/* Success toast */}
          {showSuccessMessage && <SuccessMessage />}

          {/* Bus service popup on first entry to passcard */}
          {showPopup && (
            <PopupOverlay onClose={() => setShowPopup(false)} />
          )}
        </>
      )}
    </div>
  );
}

export default App;
