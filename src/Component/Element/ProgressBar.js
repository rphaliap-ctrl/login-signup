import React from "react";

import 'bootstrap/dist/css/bootstrap.min.css';

function ProgressBar({ width }) {
  return (
    <div className="progress" style={{ height: "20px", marginTop: "30px" }}>
      <div
        className="progress-bar progress-bar-striped progress-bar-animated bg-secondary"
        style={{ width: width }}
      ></div>
    </div>
  );
}

export default ProgressBar;