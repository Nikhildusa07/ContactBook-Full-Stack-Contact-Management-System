import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Layout from "../components/Layout";
import DashboardCard from "../components/DashboardCard";

import contactService from "../services/contactService";

function Dashboard() {
    const [contacts, setContacts] = useState([]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/immutability
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const data = await contactService.getContacts();
            setContacts(data);
        } catch (error) {
            console.error(error);
        }
    };

    const favorites = contacts.filter(
        (contact) => contact.is_favorite
    ).length;

    const companies = new Set(
        contacts
            .map((contact) => contact.company)
            .filter(Boolean)
    ).size;

    const recentContacts = [...contacts]
        .sort(
            (a, b) =>
                new Date(b.created_at) -
                new Date(a.created_at)
        )
        .slice(0, 5);

    return (
        <Layout>
            

            <div className="row">

                <DashboardCard
                    title="Total Contacts"
                    value={contacts.length}
                    icon="bi-people-fill"
                    color="primary"
                />

                <DashboardCard
                    title="Favorite Contacts"
                    value={favorites}
                    icon="bi-star-fill"
                    color="warning"
                />

                <DashboardCard
                    title="Companies"
                    value={companies}
                    icon="bi-building"
                    color="success"
                />

            </div>

            <div className="card mt-4 shadow-sm">

                <div className="card-body">

                    <h4 className="mb-4">
                        Quick Actions
                    </h4>

                    <Link
                        to="/add-contact"
                        className="btn btn-primary me-3"
                    >
                        <i className="bi bi-person-plus-fill me-2"></i>
                        Add Contact
                    </Link>

                    <Link
                        to="/contacts"
                        className="btn btn-outline-primary me-3"
                    >
                        <i className="bi bi-people-fill me-2"></i>
                        View Contacts
                    </Link>

                    <Link
                        to="/favorites"
                        className="btn btn-outline-warning"
                    >
                        <i className="bi bi-star-fill me-2"></i>
                        Favorites
                    </Link>

                </div>

            </div>

            <div className="card mt-4 shadow-sm">

                <div className="card-body">

                    <div className="d-flex justify-content-between align-items-center mb-3">

                        <h4 className="mb-0">
                            Recent Contacts
                        </h4>

                        <Link
                            to="/contacts"
                            className="btn btn-sm btn-outline-primary"
                        >
                            View All
                        </Link>

                    </div>

                    {recentContacts.length === 0 ? (
                        <div className="alert alert-secondary mb-0">
                            No contacts available.
                        </div>
                    ) : (
                        <div className="table-responsive">

                            <table className="table table-hover align-middle">

                                <thead>

                                    <tr>
                                        <th>Name</th>
                                        <th>Phone</th>
                                        <th>Email</th>
                                        <th>Favorite</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {recentContacts.map((contact) => (

                                        <tr key={contact.id}>

                                            <td>
                                                {contact.first_name}{" "}
                                                {contact.last_name}
                                            </td>

                                            <td>
                                                {contact.phone}
                                            </td>

                                            <td>
                                                {contact.email || "-"}
                                            </td>

                                            <td>

                                                {contact.is_favorite ? (
                                                    <i className="bi bi-star-fill text-warning fs-5"></i>
                                                ) : (
                                                    <i className="bi bi-star text-secondary fs-5"></i>
                                                )}

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

            </div>

        </Layout>
    );
}

export default Dashboard;