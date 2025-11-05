import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";

import Input from "../Element/Input.js";
import ProgressBar from "../Element/ProgressBar.js";
import SubmitBtn from "../Element/SubmitBtn.js";
import Oauth from "../Element/Oauth.js";

import { showToast } from "../Element/Utils.js";

import { FaEnvelope, FaPhone } from "react-icons/fa";

function SetEmailOrPhoneNumberForVerify({ nextStep, updateFormData }) {
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [error, setError] = useState("");

    const emailRegex = /^[^\s@]+@gmail\.com$/;

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (email && !emailRegex.test(email)) {
            return setError("The email format is not correct!");
        }

        if (phoneNumber && phoneNumber.length !== 11) {
            return setError("Mobile number must be 11 digits!");
        }

        setError("");

        try {
            // eslint-disable-next-line no-unused-vars
            const response = await axios.post(
                "http://192.168.1.8:3000/api/v1/auth/check-email",
                { email },
                { headers: { "Content-Type": "application/json" } }
            );

            updateFormData({ email, phoneNumber });
            nextStep();
        } catch (err) {
            showToast(err.response?.data?.message || err.message, "danger");
        }
    };

    return (
        <div className="d-flex justify-content-center">
            <div className="card border-0 rounded-4 p-4" style={{ width: "400px" }}>
                <div className="card-body">
                    <h6 className="text-left mb-3">
                        Enter Email and Phone number for Verify:
                    </h6>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <Input
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                icon={<FaEnvelope />}
                                type="text"
                            />
                        </div>

                        <div className="mb-3">
                            <Input
                                placeholder="Phone number"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                icon={<FaPhone />}
                                maxLength="11"
                                type="text"
                            />
                        </div>

                        {error && (
                            <h6 className="text-danger text-center" style={{ fontSize: "13px" }}>{error}</h6>
                        )}

                        <div className="mb-2">
                            <SubmitBtn disabled={!(email && phoneNumber)} />
                        </div>
                    </form>

                    <Oauth
                        onSuccess={(user) => {
                            updateFormData({
                                email: user.email,
                                phoneNumber: user.phoneNumber || "",
                                oauthProvider: "google",
                            });
                            nextStep();
                        }}
                    />

                    <div className="mb-3">
                        <ProgressBar width="0%" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SetEmailOrPhoneNumberForVerify;