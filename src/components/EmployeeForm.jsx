import React, { useState, useEffect } from "react";

const EmployeeForm = ({ onClose, onSave, initialData }) => {
  const [formData, setFormData] = useState({
    name: "",
    empId: "",
    busStop: "",
    startDate: "",
    endDate: "",
    officeIn: "08:20",
    officeOut: "18:45",
  });

  useEffect(() => {
    if (!initialData) return;
    setFormData({
      name: initialData.name || "",
      empId: initialData.empId || "",
      busStop: initialData.busStop || "",
      startDate: "",          // keep as yyyy‑mm‑dd if you store it
      endDate: "",
      officeIn: initialData.officeIn || "08:20",
      officeOut: initialData.officeOut || "18:45",
    });
  }, [initialData]);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="employee-form-overlay">
      <div className="form-container">
        <div className="form-header">
          <span>Update Employee Details</span>
          <i className="fa-solid fa-times" onClick={onClose}></i>
        </div>

        <form className="form-body" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange("name")}
            />
          </div>

          <div className="form-group">
            <label>Employee ID</label>
            <input
              type="text"
              placeholder="Enter Employee ID"
              value={formData.empId}
              onChange={handleChange("empId")}
            />
          </div>

          <div className="form-group">
            <label>Bus Stop Name</label>
            <input
              type="text"
              placeholder="Enter bus stop name"
              value={formData.busStop}
              onChange={handleChange("busStop")}
            />
          </div>

          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              value={formData.startDate}
              onChange={handleChange("startDate")}
            />
          </div>

          <div className="form-group">
            <label>End Date</label>
            <input
              type="date"
              value={formData.endDate}
              onChange={handleChange("endDate")}
            />
          </div>

          <div className="form-group">
            <label>Office In Time</label>
            <input
              type="time"
              value={formData.officeIn}
              onChange={handleChange("officeIn")}
            />
          </div>

          <div className="form-group">
            <label>Office Out Time</label>
            <input
              type="time"
              value={formData.officeOut}
              onChange={handleChange("officeOut")}
            />
          </div>

          <button type="submit" className="save-btn">
            Save Details
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
