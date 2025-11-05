import React, { useRef, useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";

import SubmitBtn from "../Element/SubmitBtn.js";

import { showToast } from "../Element/Utils.js";

function Verify({ nextStep, contact, setPasswordHintQuestions, setSessionToken, setResetToken }) {
    const inputsRef = useRef([]);
    const [timer, setTimer] = useState(60);
    const [resendDisabled, setResendDisabled] = useState(true);
    const [code, setCode] = useState(Array(5).fill(""));
    const [submitDisabled, setSubmitDisabled] = useState(true);

    const email = contact;

    useEffect(() => {
        if (timer > 0) {
            const interval = setInterval(() => {
                setTimer(prev => prev - 1);
            }, 1000);
            return () => clearInterval(interval);
        } else {
            setResendDisabled(false);
        }
    }, [timer]);

    useEffect(() => {
        setSubmitDisabled(code.some(c => c === ""));
    }, [code]);

    const handleChange = (e, index) => {
        const value = e.target.value;
        if (/^\d?$/.test(value)) {
            const newCode = [...code];
            newCode[index] = value;
            setCode(newCode);

            if (value && index < inputsRef.current.length - 1) {
                inputsRef.current[index + 1].focus();
            }
        } else {
            e.target.value = "";
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !e.target.value && index > 0) {
            inputsRef.current[index - 1].focus();
        }
    };

    const handleResend = async () => {
        try {
            setTimer(60);
            setResendDisabled(true);
            setCode(Array(5).fill(""));
            inputsRef.current[0].focus();

            const res = await axios.post(
                "http://192.168.1.8:3000/api/v1/auth/resend-forgot-password-code",
                { email },
                { headers: { "Content-Type": "application/json" } }
            );

            const data = res.data;

            showToast(data.message, "info");

        } catch (err) {
            showToast(err.response?.data?.message || err.message, "danger");
            setResendDisabled(false);
        }
    };

    const formatTime = (seconds) => {
        const min = String(Math.floor(seconds / 60)).padStart(2, '0');
        const sec = String(seconds % 60).padStart(2, '0');
        return `${min}:${sec}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const fullCode = code.join("");

        if (fullCode.length !== 5) {
            showToast("Please enter the complete 5-digit code.", "warning");
            return;
        }

        const payload = { code: fullCode, email };
        console.log(payload);

        try {
            const response = await axios.post(
                "http://192.168.1.8:3000/api/v1/auth/verify-forgot-password-code",
                payload,
                { headers: { "Content-Type": "application/json" } }
            );

            const questions = response.data.data?.questions || [];
            setPasswordHintQuestions(questions);
            const tokenS = response.data.data?.sessionToken;
            setSessionToken(tokenS);
            const tokenR = response.data.data?.resetToken;
            setResetToken(tokenR);

            showToast(response.data.message, "success");
            nextStep();

        } catch (err) {
            showToast(err.response?.data?.message || err.message, "danger");
        }
    };

    return (
        <div className="d-flex justify-content-center">
            <div className="card border-0 rounded-4 p-4" style={{ width: "400px" }}>
                <div className="card-body">
                    <h6 className="text-left mb-1">Verify code sent for you.</h6>
                    <h6 className="text-left mb-2">Enter code:</h6>

                    <form onSubmit={handleSubmit}>
                        <div className="code-inputs d-flex justify-content-between mb-2">
                            {Array(5).fill(0).map((_, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength="1"
                                    className="form-control text-center"
                                    style={{ width: "50px", height: "50px", fontSize: "24px" }}
                                    ref={el => inputsRef.current[index] = el}
                                    value={code[index]}
                                    onChange={e => handleChange(e, index)}
                                    onKeyDown={e => handleKeyDown(e, index)}
                                />
                            ))}
                        </div>

                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-sm"
                                onClick={handleResend}
                                disabled={resendDisabled}
                            >
                                Resend code
                            </button>
                            <span className="fw-bold">{formatTime(timer)}</span>
                        </div>

                        <div className="mt-4 mb-3">
                            <SubmitBtn disabled={submitDisabled} type="submit" />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Verify;
