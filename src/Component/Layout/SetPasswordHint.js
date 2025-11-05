import React, { useState } from "react";

import Dropdown from 'react-bootstrap/Dropdown';

import 'bootstrap/dist/css/bootstrap.min.css';

import Input from "../Element/Input.js";
import ProgressBar from "../Element/ProgressBar.js";
import SubmitBtn from "../Element/SubmitBtn.js";

import { FaAlignLeft } from "react-icons/fa";

function SetPasswordHint({ nextStep, formData, updateFormData }) {
    const questions = [
        "What is your father's name?",
        "What is your mother's name?",
        "Where is your birthplace?",
        "What city do you live in?",
        "What month were you born?"
    ];

    const [selectedQuestions, setSelectedQuestions] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [dropdownTitle, setDropdownTitle] = useState("Questions");
    const [answer, setAnswer] = useState("");
    const [answers, setAnswers] = useState({} || formData.passwordHints);

    const handleSelect = (question) => {
        setDropdownTitle(question);
    };

    const handleNext = () => {
        if (!dropdownTitle || dropdownTitle === "Questions" || !answer.trim()) return;

        const newAnswers = { ...answers, [dropdownTitle]: answer };
        setAnswers(newAnswers);

        if (!selectedQuestions.includes(dropdownTitle)) {
            setSelectedQuestions((prev) => [...prev, dropdownTitle]);
        }

        setAnswer("");
        setDropdownTitle("Questions");
        setCurrentStep((prev) => Math.min(prev + 1, 3));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const securityQuestions = Object.entries(answers).map(([question, answer]) => ({
            question,
            answer,
        }));

        updateFormData({ securityQuestions });
        nextStep();
    };

    const isLastStep = currentStep >= 3;

    return (
        <div className="d-flex justify-content-center">
            <div className="card border-0 rounded-4 p-4" style={{ width: "400px" }}>
                <div className="card-body">

                    <form onSubmit={handleSubmit}>
                        {!isLastStep && (
                            <>
                                <div className="d-flex justify-content-between">
                                    <h6 className="text-left mb-4">
                                        Set your Password Hint:
                                    </h6>

                                    <strong className="text-right mb-4">{currentStep + 1}/3</strong>
                                </div>
                                <Dropdown className="mb-3" style={{ height: "38px", width: "320px" }}>
                                    <Dropdown.Toggle
                                        variant="secondary"
                                        style={{ height: "38px", width: "320px" }}
                                    >
                                        {dropdownTitle}
                                    </Dropdown.Toggle>

                                    <Dropdown.Menu align="end">
                                        {questions
                                            .filter((q) => !selectedQuestions.includes(q))
                                            .map((q, index) => (
                                                <Dropdown.Item key={index} onClick={() => handleSelect(q)}>
                                                    {q}
                                                </Dropdown.Item>
                                            ))}
                                    </Dropdown.Menu>
                                </Dropdown>

                                <div className="mb-3">
                                    <Input
                                        placeholder="Answer"
                                        value={answer}
                                        onChange={(e) => setAnswer(e.target.value)}
                                        icon={<FaAlignLeft />}
                                        type="text"
                                    />
                                </div>
                            </>
                        )}

                        <div className="mb-5 d-flex justify-content-center">
                            {!isLastStep ? (
                                <button
                                    className="btn btn-secondary btn-sm"
                                    onClick={handleNext}
                                    disabled={!answer || dropdownTitle === "Questions"}
                                >
                                    Next
                                </button>
                            ) : (
                                <div>
                                    <div className="d-flex justify-content-center">
                                        <h6 className="text-cemter mb-4">
                                            Security questions is Completed!
                                        </h6>
                                    </div>
                                    <div className="mb-5 mt-5" style={{ height: "38px", width: "280px" }}>
                                        <SubmitBtn />
                                    </div>
                                </div>
                            )}
                        </div>
                    </form>

                    <div className="mb-3">
                        <ProgressBar width="60%" />
                    </div>
                </div>
            </div>
        </div >
    );
}

export default SetPasswordHint;