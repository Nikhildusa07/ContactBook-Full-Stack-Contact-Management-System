import { useState } from "react";

function ContactForm({ initialData = {}, onSubmit }) {
    const [formData, setFormData] = useState({
        first_name: initialData.first_name || "",
        last_name: initialData.last_name || "",
        phone: initialData.phone || "",
        email: initialData.email || "",
        company: initialData.company || "",
        address: initialData.address || "",
        notes: initialData.notes || "",
        is_favorite: initialData.is_favorite || false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit}>

            <div className="row">

                <div className="col-md-6 mb-3">
                    <input
                        type="text"
                        name="first_name"
                        className="form-control"
                        placeholder="First Name"
                        value={formData.first_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <input
                        type="text"
                        name="last_name"
                        className="form-control"
                        placeholder="Last Name"
                        value={formData.last_name}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <input
                        type="text"
                        name="phone"
                        className="form-control"
                        placeholder="Phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <input
                        type="text"
                        name="company"
                        className="form-control"
                        placeholder="Company"
                        value={formData.company}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-md-6 mb-3">
                    <input
                        type="text"
                        name="address"
                        className="form-control"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-12 mb-3">
                    <textarea
                        name="notes"
                        className="form-control"
                        rows="3"
                        placeholder="Notes"
                        value={formData.notes}
                        onChange={handleChange}
                    />
                </div>

                <div className="col-12 mb-3">
                    <div className="form-check">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            name="is_favorite"
                            checked={formData.is_favorite}
                            onChange={handleChange}
                        />
                        <label className="form-check-label">
                            Favorite Contact
                        </label>
                    </div>
                </div>

                <div className="col-12">
                    <button
                        className="btn btn-success"
                        type="submit"
                    >
                        Save Contact
                    </button>
                </div>

            </div>

        </form>
    );
}

export default ContactForm;