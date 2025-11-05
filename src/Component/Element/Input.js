import React, { useState } from "react";

import 'bootstrap/dist/css/bootstrap.min.css';

import { FaEye, FaEyeSlash } from "react-icons/fa";

function Input({ placeholder, icon, value, onChange, maxLength, type }) {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShow = () => {
    setShowPassword(!showPassword);
  };

  const isPassword = type === "password";

  return (
    <div className="input-group">
      <span className="input-group-text bg-white">{icon}</span>

      <input
        type={isPassword && showPassword ? "text" : type}
        className="form-control"
        placeholder={placeholder}
        aria-label={placeholder}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
      />

      {isPassword ? (
        <span
          className="input-group-text bg-white"
          style={{ cursor: "pointer" }}
          onClick={toggleShow}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      ) : (
        <></>
      )}
    </div>
  );
}

export default Input;
