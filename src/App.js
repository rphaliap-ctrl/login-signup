import React, { useState, useEffect } from "react";
import axios from "axios";

import SetEmailOrPhoneNumberForVerify from "./Component/Layout/SetEmailOrPhoneNumberForVerify";
import SetPassWord from "./Component/Layout/SetPassword";
import SetPasswordHint from "./Component/Layout/SetPasswordHint";
import SetConfirmInformation from "./Component/Layout/SetConfirmInformation";
import Login from "./Component/Layout/Login";
import ChooseContactMethodeForResetPassword from "./Component/Layout/ChooseContactMethodeForResetPassword";
import Verify from "./Component/Layout/Verify";
import PasswordHint from "./Component/Layout/PasswordHint";
import ChangePassword from "./Component/Layout/ChangePassword";

import { showToast } from "./Component/Element/Utils";

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [active, setActive] = useState(true);
  const [signUpStep, setSignUpStep] = useState(1);
  const [signUp, setSignUp] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [forgotPasswordStep, setForgotPasswordStep] = useState(1);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [signUpData, setSignUpData] = useState({});
  const [contactData, setContactData] = useState({ email: "" });
  const [questions, setQuestions] = useState([]);
  const [sessionToken, setSessionToken] = useState("");
  const [resetToken, setResetToken] = useState("");

  const updateSignUpData = (newData) => {
    setSignUpData((prev) => ({
      ...prev,
      ...newData,
    }));
  };

  useEffect(() => {
    const requiredFields = [
      'fullname',
      'username',
      'email',
      'password',
      'checkPassword',
      'birthdate',
      'acceptedPolicy',
      'securityQuestions'
    ];

    const hasAllFields = requiredFields.every((key) => key in signUpData);

    if (hasAllFields) {
      sendSignupDataToBackend();
      setSignUpData({})
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signUpData]);


  const sendSignupDataToBackend = async () => {
    try {
      const formattedData = {
        name: signUpData.fullname,
        username: signUpData.username,
        email: signUpData.email,
        password: signUpData.password,
        passwordConfirm: signUpData.checkPassword,
        birthDate: signUpData.birthdate,
        termsAccepted: signUpData.acceptedPolicy,
        securityQuestions: signUpData.securityQuestions || [],
      };

      // eslint-disable-next-line no-unused-vars
      const res = await axios.post(
        "http://192.168.1.8:3000/api/v1/auth/signup",
        formattedData,
        { headers: { "Content-Type": "application/json" } }
      );

      showToast("Signup successful!", "success");
      showToast("Check your email to verify for activated", "info")

    } catch (error) {
      showToast(error.res.data.message, "danger");
      setSignUpData("");
    }
  };


  useEffect(() => {
    if (signUp) {
      setActive(false);
    }
  }, [signUp]);

  const signUpRenderStep = () => {
    switch (signUpStep) {
      case 1:
        return (
          <SetEmailOrPhoneNumberForVerify
            nextStep={() => setSignUpStep(2)}
            updateFormData={updateSignUpData}
          />
        );

      case 2:
        return (
          <SetPassWord
            nextStep={() => setSignUpStep(3)}
            updateFormData={updateSignUpData}
          />
        );

      case 3:
        return (
          <SetPasswordHint
            nextStep={() => setSignUpStep(4)}
            updateFormData={updateSignUpData}
          />
        );

      case 4:
        return (
          <SetConfirmInformation
            nextStep={() => {
              setSignUpStep(1);
              setSignUp(true);
            }}
            updateFormData={updateSignUpData}
          />
        );

      default:
        return <SetEmailOrPhoneNumberForVerify nextStep={() => {
          setSignUpStep(2);
          setSignUpData("")
        }}
        />;
    }
  };

  const forgotPasswordRenderStep = () => {
    switch (forgotPasswordStep) {
      case 1:
        return (
          <ChooseContactMethodeForResetPassword
            nextStep={() => setForgotPasswordStep(2)}
            setContact={setContactData}
          />
        );

      case 2:
        return (
          <Verify
            setPasswordHintQuestions={setQuestions}
            setSessionToken={setSessionToken}
            setResetToken={setResetToken}
            contact={contactData}
            nextStep={() => setForgotPasswordStep(3)}
          />
        );

      case 3:
        return (
          <PasswordHint
            nextStep={() => setForgotPasswordStep(4)}
            backToLogin={() => {
              setIsForgotPassword(false);
              setForgotPasswordStep(1);
            }}
            onReset={() => {
              setIsForgotPassword(false);
              setIsResetPassword(true);
            }}
            passwordHintQuestions={questions}
            sessionToken={sessionToken}
            contact={contactData}
          />
        );

      default:
        return (
          <ChooseContactMethodeForResetPassword
            nextStep={() => setForgotPasswordStep(2)}
            contact={contactData}
            setContact={contactData}
          />
        );
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <div className={`slider ${active ? "slide-left" : "slide-right"}`}>
          <div className="slide d-flex">
            <div className="form-panel p-4 bg-white w-100">
              <h2 className="text-center mb-4">Sign up</h2>
              {signUpRenderStep()}
            </div>

            <div className="side-panel d-flex flex-column justify-content-center align-items-center p-4">
              <h5 className="color-white">Welcome to Hkala</h5>
              <img src="/Images/HkalaLogoImage.png" alt="Hkala Logo" />
              <h6>Already have an account?</h6>
              <button className="btn btn-outline-warning" onClick={() => setActive(false)}>
                Login
              </button>
            </div>
          </div>

          <div className="slide d-flex">
            <div className="side-panel d-flex flex-column justify-content-center align-items-center p-4">
              <h5>Welcome to Hkala</h5>
              <img src="/Images/HkalaLogoImage.png" alt="Hkala Logo" />
              <h6>Don't have an account?</h6>
              <button className="btn btn-outline-warning" onClick={() => setActive(true)}>
                Sign up
              </button>
            </div>

            <div className="form-panel p-4 bg-white w-100">
              <h2 className="text-center mb-4">
                {isForgotPassword ? "Forgot Password" : "Login"}
              </h2>

              {isForgotPassword ? (
                forgotPasswordRenderStep()
              ) : isResetPassword ? (
                <ChangePassword
                  nextStep={() => setForgotPasswordStep(4)}
                  backToLogin={() => {
                    setIsResetPassword(false);
                    setForgotPasswordStep(1);
                    showToast("Your Password Update successfuly!")
                  }}
                  resetToken={resetToken}
                />
              ) : (
                <Login
                  onSuccess={() => {
                    showToast("Login successfuly!");
                  }}
                  onForgot={() => {
                    setIsForgotPassword(true);
                    setForgotPasswordStep(1);
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;