import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ContactCard from "../components/ContactCard";
import contactService from "../services/contactService";

function Contacts() {
    const [contacts, setContacts] = useState([]);
    const [search, setSearch] = useState("");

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

    const handleDelete = async (id) => {
        try {
            await contactService.deleteContact(id);

            setContacts((prev) =>
                prev.filter((contact) => contact.id !== id)
            );
        } catch (error) {
            console.error(error);
        }
    };

    const handleFavorite = (updatedContact) => {
        setContacts((prev) =>
            prev.map((contact) =>
                contact.id === updatedContact.id
                    ? updatedContact
                    : contact
            )
        );
    };

    const filteredContacts = contacts.filter((contact) => {
        const keyword = search.toLowerCase();

        return (
            contact.first_name.toLowerCase().includes(keyword) ||
            contact.last_name.toLowerCase().includes(keyword) ||
            contact.phone.includes(keyword) ||
            (contact.email || "").toLowerCase().includes(keyword)
        );
    });

    return (
        <Layout>
            <h2 className="mb-4 fw-bold">
                My Contacts
            </h2>

            <div className="mb-4">
                <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="🔍 Search by name, phone or email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {filteredContacts.length === 0 ? (
                <h4>No Contacts Found</h4>
            ) : (
                <div className="row">
                    {filteredContacts.map((contact) => (
                        <ContactCard
                            key={contact.id}
                            contact={contact}
                            onDelete={handleDelete}
                            onFavorite={handleFavorite}
                        />
                    ))}
                </div>
            )}
        </Layout>
    );
}

export default Contacts;