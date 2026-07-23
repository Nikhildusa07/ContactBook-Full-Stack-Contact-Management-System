import { useState } from "react";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import authService from "../services/authService";

function Profile() {
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        old_password: "",
        new_password: "",
        confirm_password: "",
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        if (formData.new_password !== formData.confirm_password) {
            setError("Passwords do not match.");
            return;
        }

        try {
            await authService.changePassword({
                old_password: formData.old_password,
                new_password: formData.new_password,
                confirm_password: formData.confirm_password,
            });

            setMessage("Password changed successfully.");

            setFormData({
                old_password: "",
                new_password: "",
                confirm_password: "",
            });
        } catch (err) {
            setError(
                err?.response?.data?.detail ||
                "Unable to change password."
            );
        }
    };

    return (
        <Layout>

            <h2 className="fw-bold mb-4">
                My Profile
            </h2>

            <div className="row">

                <div className="col-lg-5">

                    <div className="card shadow-sm">

                        <div className="card-body text-center">

                            <i
                                className="bi bi-person-circle"
                                style={{
                                    fontSize: "90px",
                                    color: "#0d6efd",
                                }}
                            ></i>

                            <h3 className="mt-3">
                                {user?.username}
                            </h3>

                            <p className="text-muted">
                                {user?.email}
                            </p>

                        </div>

                    </div>

                </div>

                <div className="col-lg-7">

                    <div className="card shadow-sm">

                        <div className="card-body">

                            <h4 className="mb-4">
                                Change Password
                            </h4>

                            {message && (
                                <div className="alert alert-success">
                                    {message}
                                </div>
                            )}

                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Current Password
                                    </label>

                                    <input
                                        type="password"
                                        name="old_password"
                                        className="form-control"
                                        value={formData.old_password}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label className="form-label">
                                        New Password
                                    </label>

                                    <input
                                        type="password"
                                        name="new_password"
                                        className="form-control"
                                        value={formData.new_password}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-4">

                                    <label className="form-label">
                                        Confirm Password
                                    </label>

                                    <input
                                        type="password"
                                        name="confirm_password"
                                        className="form-control"
                                        value={formData.confirm_password}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <button
                                    className="btn btn-primary"
                                    type="submit"
                                >
                                    <i className="bi bi-key-fill me-2"></i>
                                    Update Password
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </Layout>
    );
}

export default Profile;