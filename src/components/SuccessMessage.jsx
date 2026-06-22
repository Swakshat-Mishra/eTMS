// src/components/SuccessMessage.jsx
import React, { useEffect, useState } from 'react';

const SuccessMessage = ({ onClose }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onClose) onClose();
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  // return (
  //   // <div className="success-message">
  //   //   Details Updated Successfully!
  //   // </div>
  // );
};

export default SuccessMessage;
