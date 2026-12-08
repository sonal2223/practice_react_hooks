import React, { useState } from 'react';

const RegistrationForm = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        password: ""
    });

    const [submittedData, setSubmittedData] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmittedData(formData);
    };

    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="border border-dark border-2 rounded p-4">

                        <h2 className="text-center mb-4">
                            Registration Form
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">
                                <label>Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    placeholder="Enter Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="Enter Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label>Mobile</label>
                                <input
                                    type="tel"
                                    name="mobile"
                                    className="form-control"
                                    placeholder="Enter Mobile"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    pattern="[0-9]{10}"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label>Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    placeholder="Enter Password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button type="submit" className="btn btn-primary w-100">
                                Register
                            </button>

                        </form>

                        {submittedData && (
                            <div className="border rounded p-3 mt-4">

                                <h4 className="text-center">
                                    Registration Details
                                </h4>

                                <p>Name: {submittedData.name}</p>
                                <p>Email: {submittedData.email}</p>
                                <p>Mobile: {submittedData.mobile}</p>
                                <p>Password: ********</p>

                            </div>
                        )}

                    </div>

                </div>

            </div>

        </div>
    );
};

export default RegistrationForm;