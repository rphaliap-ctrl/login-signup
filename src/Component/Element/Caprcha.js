import React, { useState, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";

const CaptchaGate = ({ children }) => {
  const [verified, setVerified] = useState(false);
  const [ready, setReady] = useState(false); 

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleVerify = (value) => {
    if (value) {
      setVerified(true);
    }
  };

  if (!ready) return null;

  if (!verified) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <ReCAPTCHA
          sitekey="6LeUr_krAAAAAHQ802O3a9ihPwI4-eaW0-0OJx5a"
          onChange={handleVerify}
        />
      </div>
    );
  }

  return <>{children}</>;
};

export default CaptchaGate;
