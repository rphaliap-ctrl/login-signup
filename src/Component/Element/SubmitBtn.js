import React from "react";

import 'bootstrap/dist/css/bootstrap.min.css';

function SubmitBtn({disabled}) {
  return (
    <button type="submit" className="btn btn-secondary w-100 fw-bold" disabled={disabled}>
      Submit
    </button>
  );
}

export default SubmitBtn;