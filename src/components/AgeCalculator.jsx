import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const AgeCalculator = () => {
  const [dob, setDob] = useState(new Date());
  const [targetDate, setTargetDate] = useState(new Date());
  const [age, setAge] = useState("");

  const calculateAge = () => {
    const diff = new Date(targetDate - dob);
    const years = diff.getUTCFullYear() - 1970;
    const months = diff.getUTCMonth();
    const days = diff.getUTCDate() - 1;
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    setAge({
      years,
      months,
      days,
      minutes,
      seconds,
    });
  };

  return (
    <div className="age-calculator">
      <h2 className="text-light mb-4">Age Calculator</h2>

      {/* Date of Birth Input */}
      <div className="form-group mb-4">
        <label className="text-light text-start">Select Date of Birth:</label>
        <DatePicker
          selected={dob}
          onChange={setDob}
          className="form-control"
          dateFormat="MM/dd/yyyy"
          showMonthDropdown
          showYearDropdown
          scrollableYearDropdown
          yearDropdownItemNumber={50}
        />
      </div>

      {/* Target Date Input */}
      <div className="form-group mb-4">
        <label className="text-light text-start">Select Target Date:</label>
        <DatePicker
          selected={targetDate}
          onChange={setTargetDate}
          className="form-control"
          dateFormat="MM/dd/yyyy"
          showMonthDropdown
          showYearDropdown
          scrollableYearDropdown
          yearDropdownItemNumber={50}
        />
      </div>

      {/* Calculate Button */}
      <button onClick={calculateAge} className="btn btn-primary mb-4 w-100">
        Calculate Age
      </button>

      {/* Age Result */}
      {age && (
        <div className="age-result text-light">
          <h4 className="mb-3">Your Age:</h4>
          <div className="age-info">
            <div className="age-detail">
              <strong>Years:</strong> {age.years} years
            </div>
            <div className="age-detail">
              <strong>Months:</strong> {age.months} months
            </div>
            <div className="age-detail">
              <strong>Days:</strong> {age.days} days
            </div>
            <div className="age-detail">
              <strong>Minutes:</strong> {age.minutes} minutes
            </div>
            
          </div>
        </div>
      )}
    </div>
  );
};

export default AgeCalculator;
