import React, { useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";

import Input from "../Element/Input.js";
import SubmitBtn from "../Element/SubmitBtn.js";

import { showToast } from "../Element/Utils.js";

import { FaEnvelope } from "react-icons/fa";

function ChooseContactMethodeForResetPassword({ nextStep, setContact }) {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const emailRegex = /^[^\s@]+@gmail\.com$/;

    const handleSubmit = async (e) => {
        e.preventDefault();

        setContact("")
        setError("");

        try {
            const response = await axios.post(
                "http://192.168.1.8:3000/api/v1/auth/forgot-password",
                { email: email },
                { headers: { "Content-Type": "application/json" } }
            );

            showToast(response.data.message, "info");

            setContact( email );
            nextStep();
        } catch (err) {
            showToast(err.response.data.message, "warning");
            setContact("");
        }
    };

    useEffect(() => {
        setContact(email);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [email])

    const handleEmail = (e) => {
        setEmail(e.target.value);
        if (e.target.value && !emailRegex.test(e.target.value)) {
            setError("The email format is not correct!");
        } else {
            setError("");
        }
    }
    
    return (
        <div className="d-flex justify-content-center">
            <div className="card border-0 rounded-4 p-4" style={{ width: "400px" }}>
                <div className="card-body">
                    <h6 className="text-left mb-3 mt-4">
                        Enter Email for Verify:
                    </h6>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <Input
                                placeholder="Email"
                                value={email}
                                onChange={handleEmail}
                                icon={<FaEnvelope />}
                                type="text"
                            />
                        </div>

                        {error && (
                            <h6 className="text-danger text-center" style={{ fontSize: "13px" }}>{error}</h6>
                        )}

                        <div className="mt-5">
                            <SubmitBtn disabled={!(email)} />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ChooseContactMethodeForResetPassword;