import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";

import Input from "../Element/Input.js";
import SubmitBtn from "../Element/SubmitBtn.js";

import { showToast } from "../Element/Utils.js";

import { FaLock, FaCheckCircle } from "react-icons/fa";

function ChangePassword({ backToLogin, resetToken }) {
    const [password, setPassword] = useState("");
    const [checkPassword, setCheckPassword] = useState("");
    const [conditions, setConditions] = useState({
        minLength: false,
        hasUpperCase: false,
        hasLowerCase: false,
        hasNumber: false,
        hasSpecialChar: false,
    });
    const [matchPassword, setMatchPassword] = useState(null);

    const checkPasswordStrength = (pwd) => {
        const minLength = pwd.length >= 8;
        const hasUpperCase = /[A-Z]/.test(pwd);
        const hasLowerCase = /[a-z]/.test(pwd);
        const hasNumber = /[0-9]/.test(pwd);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);

        setConditions({
            minLength: pwd.length > 0 ? minLength : false,
            hasUpperCase: pwd.length > 0 ? hasUpperCase : false,
            hasLowerCase: pwd.length > 0 ? hasLowerCase : false,
            hasNumber: pwd.length > 0 ? hasNumber : false,
            hasSpecialChar: pwd.length > 0 ? hasSpecialChar : false,
        });
    };

    const checkPasswordMatch = () => {
        if (checkPassword.length === 0) {
            setMatchPassword(null);
        } else {
            setMatchPassword(password === checkPassword);
        }
    };

    const canSubmit = Object.values(conditions).every((v) => v === true) && matchPassword === true;

    useEffect(() => {
        checkPasswordStrength(password);
        checkPasswordMatch();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [password, checkPassword]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (password !== checkPassword) {
            return showToast("Passwords do not match!");
        }

        try {
            // eslint-disable-next-line no-unused-vars
            const response = await axios.post(
                "http://192.168.1.8:3000/api/v1/auth/reset-password",
                {
                    token: resetToken,
                    newPassword: password,
                    passwordConfirm: checkPassword
                },
                { headers: { "Content-Type": "application/json" } }
            );

            setTimeout(() => backToLogin(), 1000);
        } catch (err) {
            showToast(err.response.data.message, "warning");
            setPassword("");
            setCheckPassword("");
        }
    };

    return (
        <div className="d-flex justify-content-center">
            <div className="card border-0 rounded-4" style={{ width: "400px", padding: "0 24px 24px 24px" }}>
                <div className="card-body" style={{ padding: "0 16px 16px 16px" }}>
                    <h6 className="text-left mb-3">
                        Set your new Password:
                    </h6>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <Input
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                icon={<FaLock />}
                                type="password"
                            />
                        </div>

                        <div className="mb-1">
                            <Input
                                placeholder="Check Password"
                                value={checkPassword}
                                onChange={(e) => setCheckPassword(e.target.value)}
                                icon={<FaCheckCircle />}
                                type="password"
                            />
                        </div>

                        {matchPassword === true && (
                            <p style={{ color: "green", fontSize: "12px", marginBottom: "0" }}>Password is match</p>
                        )}
                        {matchPassword === false && (
                            <p style={{ color: "red", fontSize: "12px", marginBottom: "0" }}>Password does not match</p>
                        )}

                        <div className="mb-1 mt-3">
                            {Object.entries(conditions).map(([key, value]) => (
                                <div className="form-check" key={key}>
                                    <input className="form-check-input" type="checkbox" checked={value} readOnly />
                                    <label className="form-check-label" style={{ fontSize: "12px" }}>
                                        {key === "minLength" && "Use 8 Letter"}
                                        {key === "hasUpperCase" && "Use Capital Letter"}
                                        {key === "hasLowerCase" && "Use Small Letter"}
                                        {key === "hasNumber" && "Use Number"}
                                        {key === "hasSpecialChar" && "Use Character"}
                                    </label>
                                </div>
                            ))}
                        </div>

                        <div className="mb-2 mt-3">
                            <SubmitBtn disabled={!canSubmit} type="submit" />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ChangePassword;