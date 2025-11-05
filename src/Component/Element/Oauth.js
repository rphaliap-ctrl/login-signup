import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";

import { showToast } from "./Utils";

import { FaGoogle } from "react-icons/fa";
import { useGoogleLogin } from "@react-oauth/google";


function Oauth({ onSuccess }) {
    const login = useGoogleLogin({
        onSuccess: async (response) => {
            try {
                const userInfoRes = await axios.get(
                    "https://www.googleapis.com/oauth2/v3/userinfo",
                    {
                        headers: { Authorization: `Bearer ${response.access_token}` },
                    }
                );

                const userInfo = userInfoRes.data;

                const backendRes = await axios.post(
                    "http://192.168.1.8:3000/api/v1/auth/signup",
                    {
                        provider: "google",
                        oauthId: userInfo.sub, 
                        email: userInfo.email,
                        name: userInfo.name,
                        avatar: userInfo.picture,
                    }
                );

                const data = backendRes.data;

                showToast(`Welcome ${userInfo.name}!`, "success");

                if (onSuccess) onSuccess(data.user);

            } catch (err) {
                showToast(err.response?.data?.message || "OAuth login failed", "danger");
            }
        },
        onError: (err) => {
            showToast("Google login failed!", "danger");
        },
    });

    return (
        <div>
            <div className="d-flex align-items-center mt-3">
                <div className="flex-grow-1 border-bottom"></div>
                <small className="mx-2 text-muted">Use another way</small>
                <div className="flex-grow-1 border-bottom"></div>
            </div>

            <div className="d-flex justify-content-center mt-3">
                <button
                    type="button"
                    onClick={() => login()}
                    className="btn btn-outline-secondary rounded-circle p-2"
                >
                    <FaGoogle size={25} color="#DB4437" />
                </button>
            </div>
        </div>
    );
}

export default Oauth;
