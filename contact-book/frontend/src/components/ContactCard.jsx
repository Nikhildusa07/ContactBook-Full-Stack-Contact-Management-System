import { Link } from "react-router-dom";
import contactService from "../services/contactService";

function ContactCard({ contact, onDelete, onFavorite }) {
    const initials = `${contact.first_name?.charAt(0) || ""}${contact.last_name?.charAt(0) || ""}`.toUpperCase();

    const handleDelete = () => {
        if (window.confirm(`Delete ${contact.first_name}?`)) {
            onDelete(contact.id);
        }
    };

    const handleFavorite = async () => {
        try {
            const updated = await contactService.toggleFavorite(contact);
            onFavorite(updated);
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="col-lg-4 col-md-6 mb-4">
            <div className="card contact-card h-100">

                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center mb-3">

                        <div className="avatar">
                            {initials}
                        </div>

                        <button
                            className="btn btn-link p-0 border-0"
                            onClick={handleFavorite}
                        >
                            <i
                                className={`bi ${
                                    contact.is_favorite
                                        ? "bi-star-fill text-warning"
                                        : "bi-star text-secondary"
                                } fs-4`}
                            ></i>
                        </button>

                    </div>

                    <h4 className="fw-bold mb-3">
                        {contact.first_name} {contact.last_name}
                    </h4>

                    <p className="mb-2">
                        <i className="bi bi-telephone-fill text-primary me-2"></i>
                        {contact.phone}
                    </p>

                    <p className="mb-2">
                        <i className="bi bi-envelope-fill text-danger me-2"></i>
                        {contact.email || "No Email"}
                    </p>

                    <p className="mb-4">
                        <i className="bi bi-building text-success me-2"></i>
                        {contact.company || "No Company"}
                    </p>

                    <div className="d-flex justify-content-between">

                        <Link
                            to={`/edit-contact/${contact.id}`}
                            className="btn btn-warning"
                        >
                            <i className="bi bi-pencil-square me-1"></i>
                            Edit
                        </Link>

                        <button
                            className="btn btn-danger"
                            onClick={handleDelete}
                        >
                            <i className="bi bi-trash me-1"></i>
                            Delete
                        </button>

                    </div>

                </div>

            </div>
        </div>
    );
}

export default ContactCard;