// src/components/RequestStatus.jsx
import React, { useState, useEffect } from 'react';
import { IoChevronBack } from 'react-icons/io5';
import Loader from './Loader';

const RequestStatus = ({ onBack }) => {
  const [loading, setLoading] = useState(true);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      const dateArray = getDateRange('01122024');
      const requestData = generateRequestData(dateArray);
      setRequests(requestData);
      setLoading(false);
    }, 500);
  }, []);

  const generateRequestData = (dateArray) => {
    const a = 1740484;
    return dateArray
      .map((datePair, i) => {
        const c = Math.floor(100 + Math.random() * 900);
        const id = a + 62600 * i + c;
        const status = i + 1 === dateArray.length ? 'Approved' : 'Expired';
        return {
          id,
          status,
          startDate: datePair[0],
          endDate: datePair[1],
          busStop: 'Thane Stn.E Kopari',
          officeIn: '7:00',
          officeOut: '17:45',
        };
      })
      .reverse();
  };

  const getDateRange = (pastDate) => {
    const parseDate = (ddmmyyyy) => {
      const day = parseInt(ddmmyyyy.substring(0, 2), 10);
      const month = parseInt(ddmmyyyy.substring(2, 4), 10) - 1;
      const year = parseInt(ddmmyyyy.substring(4, 8), 10);
      return new Date(year, month, day);
    };

    const formatDate = (date) => {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      return `${yyyy}-${mm}-${dd}`;
    };

    const firstDate = parseDate(pastDate);
    const lastDate = new Date();
    const result = [];
    let tempDate = new Date(firstDate.getFullYear(), firstDate.getMonth(), 1);

    while (tempDate <= lastDate) {
      const year = tempDate.getFullYear();
      const month = tempDate.getMonth();
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      result.push([formatDate(firstDay), formatDate(lastDay)]);
      tempDate.setMonth(tempDate.getMonth() + 1);
    }
    return result;
  };

  if (loading) return <Loader />;

  return (
    <div className="request-status">
      <div className="req-header">
        <IoChevronBack className="back-icon" onClick={onBack} />
        <span className="back-text">Back</span>
        <b>Buspass Request Status</b>
      </div>

      <div className="req-body">
        {requests.map((req) => (
          <div key={req.id} className="request-item">
            <div className="r-row1">
              <span>Request ID: {req.id}</span>
              <span
                style={{
                  color: req.status === 'Approved' ? 'lightgreen' : 'orange',
                }}
              >
                {req.status}
              </span>
            </div>

            <div className="r-row2">
              <div className="route-info">
                Thane Stn.E Kopari
                <br />
                TCS Olympus
              </div>
              {req.status === 'Approved' && (
                <div className="cancel-btn">Cancel</div>
              )}
            </div>

            <div className="r-row3">
              Bus Stop Name: {req.busStop}
            </div>

            <div className="r-row4">
              <span>OfficeInTime: {req.officeIn}</span>
              <span>Drop: {req.officeOut}</span>
            </div>

            <div className="r-row5">
              <span>Start Date: {req.startDate}</span>
              <span>End Date: {req.endDate}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RequestStatus;
