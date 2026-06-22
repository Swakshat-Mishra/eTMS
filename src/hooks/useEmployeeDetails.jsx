// src/hooks/useEmployeeDetails.js
import { useState, useEffect } from 'react';

const useEmployeeDetails = () => {
  const getCurrentMonthDates = () => {
    const now = new Date();
    const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    
    return {
      start: firstOfMonth.toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      }),
      end: lastOfMonth.toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      })
    };
  };

  const currentDates = getCurrentMonthDates();
  
  const getInitialDetails = () => {
    const saved = localStorage.getItem('employeeDetails');
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      name: "SWAKSHAT MISHRA",
      empId: "2873435",
      busStop: "Thane Stn. E Kopari",
      officeIn: "08:20",
      officeOut: "18:45",
      startDate: currentDates.start,
      endDate: currentDates.end,
      route: "Thane Stn. E Kopari to TCS Olympus And Return Via-FAST"
    };
  };
  
  const [employeeDetails, setEmployeeDetails] = useState(getInitialDetails);

  const updateEmployeeDetails = (formData) => {
    const now = new Date();
    const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    
    const formattedStart = firstOfMonth.toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });
    
    const formattedEnd = lastOfMonth.toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short', 
      year: 'numeric' 
    });

    const updatedDetails = {
      ...employeeDetails,
      ...formData,
      name: formData.name.toUpperCase(),
      startDate: formattedStart,
      endDate: formattedEnd,
      route: `${formData.busStop} to TCS Olympus And Return Via-FAST`
    };
    
    setEmployeeDetails(updatedDetails);
    localStorage.setItem('employeeDetails', JSON.stringify(updatedDetails));
  };

  return { employeeDetails, updateEmployeeDetails };
};

export default useEmployeeDetails;
