import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import ContactForm from "../components/ContactForm";
import contactService from "../services/contactService";

function AddContact() {

    const navigate = useNavigate();

    const handleSubmit = async (data) => {

        try {

            await contactService.addContact(data);

            navigate("/contacts");

        } catch (error) {

            console.error(error);

        }

    };

    return (

        <Layout>

            <h2 className="mb-4 fw-bold">
                Add Contact
            </h2>

            <ContactForm onSubmit={handleSubmit} />

        </Layout>

    );

}

export default AddContact;