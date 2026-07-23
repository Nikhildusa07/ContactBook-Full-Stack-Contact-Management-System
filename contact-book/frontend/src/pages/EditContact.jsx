import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import ContactForm from "../components/ContactForm";
import contactService from "../services/contactService";

function EditContact() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [contact, setContact] = useState(null);

    useEffect(() => {

    const fetchContact = async () => {

        try {

            const data = await contactService.getContact(id);

            setContact(data);

        } catch (error) {

            console.log("Failed to fetch contact:",error);

        }

    };

    fetchContact();

}, [id]);

    const handleSubmit = async (data) => {

        try {

            await contactService.updateContact(id, data);

            navigate("/contacts");

        } catch (error) {

            console.log("Failed to update contact:",error);

        }

    };

    if (!contact) {

        return <h3 className="text-center mt-5">Loading...</h3>;

    }

    return (

    // eslint-disable-next-line no-undef
    <Layout>

        <h2 className="mb-4 fw-bold">
            Edit Contact
        </h2>

        <ContactForm
            initialData={contact}
            onSubmit={handleSubmit}
        />

    </Layout>

        );

}

export default EditContact;