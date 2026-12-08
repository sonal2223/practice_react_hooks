import React, { useState } from 'react';
import '../App.css';

const RegistrationForm = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        password: ""
    });

    const [submittedData, setSubmittedData] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        setSubmittedData(formData);
    };

    return (
        <div className="registration-container">

            <h2>Registration Form</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Your Name"
                    className="form-control mb-3"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Your Email"
                    className="form-control mb-3"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="tel"
                    name="mobile"
                    placeholder="Enter Your Mobile Number"
                    className="form-control mb-3"
                    value={formData.mobile}
                    onChange={handleChange}
                    pattern="[0-9]{10}"
                    maxLength="10"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Your Password"
                    className="form-control mb-3"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit" className="btn btn-primary w-100">
                    Register
                </button>

            </form>

            {submittedData && (

                <div className="result-container mt-4">

                    <h3>Registration Details</h3>

                    <p><strong>Name:</strong> {submittedData.name}</p>

                    <p><strong>Email:</strong> {submittedData.email}</p>

                    <p><strong>Mobile:</strong> {submittedData.mobile}</p>

                    <p><strong>Password:</strong> {submittedData.password}</p>

                </div>

            )}

        </div>
    );
};

export default RegistrationForm;