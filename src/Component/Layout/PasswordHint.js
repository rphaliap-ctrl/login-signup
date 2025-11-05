import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";

import Input from "../Element/Input.js";
import SubmitBtn from "../Element/SubmitBtn.js";

import { showToast } from "../Element/Utils.js";

import { FaAlignLeft } from "react-icons/fa";

function PasswordHint({ contact, onReset, backToLogin, passwordHintQuestions, sessionToken }) {
    const [answers, setAnswers] = useState(Array(passwordHintQuestions.length).fill(""));
    const [showPasswordHint, setShowPasswordHint] = useState(false);
    const [hintText, setHintText] = useState("");

    const email = contact;
    const questions = passwordHintQuestions || [];
    const token = sessionToken;

    const handleChange = (value, index) => {
        const newAnswers = [...answers];
        newAnswers[index] = value;
        setAnswers(newAnswers);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setAnswers([])

        try {
            const response = await axios.post(
                "http://192.168.1.8:3000/api/v1/auth/verify-security-answers",
                {
                    sessionToken: token,
                    email,
                    answers
                },
                { headers: { "Content-Type": "application/json" } }
            );

            const data = response.data;

            setHintText(data.hint || "Your answers is wrong");
            setShowPasswordHint(true);

        } catch (err) {
            showToast(err.response?.data?.message || err.message, "danger");
        }
    };

    const handleResetPassword = (e) => {
        e.preventDefault();
        onReset();
    };

    const handleYes = (e) => {
        e.preventDefault();
        backToLogin();
    };

    const handleNo = (e) => {
        e.preventDefault();
        onReset();
    };

    const isDisabled = answers.some((answer) => answer.trim() === "");

    return (
        <div className="d-flex justify-content-center">
            <div className="card border-0 rounded-4" style={{ width: "400px", padding: "0" }}>
                <div className="card-body" style={{ width: "400px", padding: "0" }}>
                    <h6 className="text-center mb-4">Password Hint Questions</h6>

                    <form onSubmit={handleSubmit}>
                        <div>
                            {questions.length > 0 ? (
                                questions.map((q, idx) => (
                                    <div key={idx} className="d-flex justify-content-between align-items-center mb-4">
                                        <span style={{ width: "50%", fontSize: "13px", fontWeight: "bold" }}>{q.question}</span>
                                        <div style={{ width: "50%" }}>
                                            <Input
                                                placeholder="Answer"
                                                value={answers[idx] || ""}
                                                onChange={(e) => handleChange(e.target.value, idx)}
                                                icon={<FaAlignLeft />}
                                                type="text"
                                            />
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-muted">Loading questions...</p>
                            )}
                        </div>

                        <div className="mt-5 mb-3 justify-content-center" style={{ height: "38px", width: "320px", margin: "auto" }}>
                            <SubmitBtn disabled={isDisabled || questions.length === 0} type="submit" />
                        </div>

                        {showPasswordHint && (
                            <div className="privacy-overlay-inside" onClick={() => setShowPasswordHint(false)}>
                                <div className="privacy-modal-inside" onClick={(e) => e.stopPropagation()}>
                                    <h4 className="text-center mb-3">Password Hint</h4>
                                    <h5 className="text-center fw-bold">{hintText}</h5>
                                    <hr style={{ width: "200px", margin: "auto" }} />
                                    <div className="d-flex justify-content-between align-items-center mt-4">
                                        <span style={{ fontSize: "13px" }}>Do you remember your password?</span>
                                        <button onClick={handleYes} className="btn btn-primary btn-sm">Yes</button>
                                        <button onClick={handleNo} className="btn btn-primary btn-sm">No</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="mb-3 d-flex justify-content-center">
                            <button type="button" className="privacy-link" onClick={handleResetPassword}>
                                Reset Password
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default PasswordHint;