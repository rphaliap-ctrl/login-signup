import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";

import Input from "../Element/Input.js";
import SubmitBtn from "../Element/SubmitBtn.js";
import Oauth from "../Element/Oauth.js";

import { showToast } from "../Element/Utils.js";

import { FaUser, FaLock } from "react-icons/fa";

function Login({ onSuccess, onForgot }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const UsernameHandleChange = (e) => {
        const regex = /^[a-zA-Z0-9._-]*$/;
        if (regex.test(e.target.value)) {
            setUsername(e.target.value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://192.168.1.8:3000/api/v1/auth/login", {
                username,
                password
            });

            onSuccess(response.data);
        } catch (error) {
            if (error.response) {
                showToast(error.response.data.message || "Login failed", "danger");
            } else {
                showToast("Network error. Please try again.", "warning");
            }
        }
    };

    const handleForgotPassword = (e) => {
        e.preventDefault();
        onForgot();
    }

    return (
        <div className="d-flex justify-content-center">
            <div className="card border-0 rounded-4 p-4" style={{ width: "400px" }}>
                <div className="card-body">
                    <h6 className="text-center mb-3">
                        Enter Username and Password.
                    </h6>

                    <form onSubmit={handleSubmit}>
                        <div className="mb-2">
                            <Input
                                placeholder="Username"
                                value={username}
                                onChange={UsernameHandleChange}
                                icon={<FaUser />}
                                type="text"
                            />
                        </div>

                        <div className="mb-1">
                            <Input
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                icon={<FaLock />}
                                type="password"
                            />
                        </div>

                        <div className="mb-3 d-flex justify-content-center">
                            <button type="button" className="privacy-link" onClick={handleForgotPassword}>
                                Forgot Password
                            </button>
                        </div>

                        <div className="mb-2">
                            <SubmitBtn disabled={!(username || password)} />
                        </div>
                    </form>

                    <Oauth onSuccess={onSuccess} />
                </div>
            </div>
        </div>
    );
}

export default Login;