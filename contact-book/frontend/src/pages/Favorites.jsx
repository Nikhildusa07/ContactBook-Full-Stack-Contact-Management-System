import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ContactCard from "../components/ContactCard";
import contactService from "../services/contactService";

function Favorites() {
    const [favorites, setFavorites] = useState([]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/immutability
        fetchFavorites();
    }, []);

    const fetchFavorites = async () => {
        try {
            const data = await contactService.getContacts();
            setFavorites(
                data.filter((contact) => contact.is_favorite)
            );
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await contactService.deleteContact(id);

            setFavorites((prev) =>
                prev.filter((contact) => contact.id !== id)
            );
        } catch (error) {
            console.error(error);
        }
    };

    const handleFavorite = (updatedContact) => {
        if (updatedContact.is_favorite) {
            setFavorites((prev) =>
                prev.map((contact) =>
                    contact.id === updatedContact.id
                        ? updatedContact
                        : contact
                )
            );
        } else {
            setFavorites((prev) =>
                prev.filter((contact) => contact.id !== updatedContact.id)
            );
        }
    };

    return (
        <Layout>
            <h2 className="fw-bold mb-4">
                Favorite Contacts
            </h2>

            {favorites.length === 0 ? (
                <div className="alert alert-warning">
                    No Favorite Contacts Found.
                </div>
            ) : (
                <div className="row">
                    {favorites.map((contact) => (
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

export default Favorites;