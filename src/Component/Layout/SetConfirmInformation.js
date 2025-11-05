import React, { useState, useRef } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";

import "./SetConfirmInformation.css";

import Input from "../Element/Input.js";
import ProgressBar from "../Element/ProgressBar.js";
import SubmitBtn from "../Element/SubmitBtn.js";
import { showToast } from "../Element/Utils.js";

import { FaUser, FaIdCard } from "react-icons/fa";
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

function SetConfirmInformation({ nextStep, updateFormData }) {
    const [username, setUsername] = useState("");
    const [fullname, setFullname] = useState("");
    const [date, setDate] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [acceptedPolicy, setAcceptedPolicy] = useState(false);
    const [showPolicy, setShowPolicy] = useState(false);
    const fileInputRef = useRef(null);

    const handleButtonClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setImagePreview(e.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUsernameChange = (e) => {
        const regex = /^[a-zA-Z0-9._-]*$/;
        if (regex.test(e.target.value)) {
            setUsername(e.target.value);
        }
    };

    const handleFullnameChange = (e) => {
        setFullname(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // eslint-disable-next-line no-unused-vars
            const response = await axios.post(
                "http://192.168.1.8:3000/api/v1/auth/check-username",
                { username },
                { headers: { "Content-Type": "application/json" } }
            );

            updateFormData({
                username,
                fullname,
                birthdate: date ? new Date(date).toISOString() : null,
                acceptedPolicy,
                imagePreview,
            });

            nextStep();

        } catch (err) {
            showToast(err.response?.data?.message || err.message, "danger");
        }
    };


    const isFormValid =
        username.trim() !== "" &&
        fullname.trim() !== "" &&
        date !== null &&
        acceptedPolicy &&
        imagePreview !== null;

    return (
        <div className="d-flex justify-content-center">
            <div className="card border-0 rounded-4" style={{ width: "400px", paddingLeft: "24px", paddingRight: "24px", paddingBottom: "24px", paddingTop: "0" }}>
                <div className="card-body" style={{ paddingLeft: "16px", paddingRight: "16px", paddingBottom: "16px", paddingTop: "0" }}>
                    <h6 className="text-center mt-3">
                        Complete your Profile.
                    </h6>

                    <form onSubmit={handleSubmit}>
                        <div className="d-flex justify-content-between mb-2">
                            <h6 className="text-left mt-3" style={{ fontSize: "14px" }}>
                                Choose Photo:
                            </h6>

                            <button
                                type="button"
                                className="btn btn-outline-secondary rounded-circle p-0"
                                onClick={handleButtonClick}
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    overflow: "hidden",
                                    padding: 0
                                }}
                            >
                                {imagePreview ? (
                                    <img
                                        src={imagePreview}
                                        alt="Profile"
                                        style={{ width: "100%", height: "100%", objectFit: "cover", marginTop: "0" }}
                                    />
                                ) : (
                                    <AddPhotoAlternateIcon style={{ fontSize: 30, color: "black" }} />
                                )}
                            </button>

                            <input
                                type="file"
                                accept="image/*"
                                ref={fileInputRef}
                                style={{ display: "none" }}
                                onChange={handleFileChange}
                            />
                        </div>

                        <div className="mb-2">
                            <Input
                                placeholder="Username"
                                value={username}
                                onChange={handleUsernameChange}
                                icon={<FaUser />}
                                type="text"
                            />
                        </div>

                        <div className="mb-2">
                            <Input
                                placeholder="Full name"
                                value={fullname}
                                onChange={handleFullnameChange}
                                icon={<FaIdCard />}
                                type="text"
                            />
                        </div>

                        <LocalizationProvider dateAdapter={AdapterDateFns}>
                            <DatePicker
                                label="Birthdate"
                                value={date}
                                onChange={(newValue) => setDate(newValue)}
                                slotProps={{
                                    textField: { fullWidth: true },
                                }}
                            />
                        </LocalizationProvider>

                        <div className="form-check d-flex align-items-center gap-2 mb-3 mt-2">
                            <input
                                className="form-check-input"
                                type="checkbox"
                                checked={acceptedPolicy}
                                onChange={(e) => setAcceptedPolicy(e.target.checked)}
                                style={{ cursor: "pointer" }}
                            />

                            <label className="form-check-label mt-1" style={{ fontSize: "13px" }}>
                                I accept{" "}
                                <button
                                    type="button"
                                    className="privacy-link"
                                    onClick={() => setShowPolicy(true)}
                                >
                                    Privacy Policy
                                </button>{" "}
                                terms
                            </label>
                        </div>

                        <SubmitBtn disabled={!isFormValid} />
                    </form>

                    {showPolicy && (
                        <div
                            className="privacy-overlay-inside"
                            onClick={() => setShowPolicy(false)}
                        >
                            <div
                                className="privacy-modal-inside"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <h5 className="privacy-title">Privacy Policy</h5>
                                <p className="privacy-text">
                                    Your privacy is important to us. We collect minimal data
                                    necessary to provide our services. By using this site, you
                                    agree to our data handling practices and consent to our terms.
                                </p>
                                <div className="text-end mt-3">
                                    <button
                                        onClick={() => setShowPolicy(false)}
                                        className="btn btn-primary btn-sm"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="mt-3">
                        <ProgressBar width="80%" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SetConfirmInformation;