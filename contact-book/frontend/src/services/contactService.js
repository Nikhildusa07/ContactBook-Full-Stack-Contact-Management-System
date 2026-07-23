import api from "../api/axios";

const contactService = {
    getContacts: async () => {
        const response = await api.get("contacts/");
        return response.data;
    },

    getContact: async (id) => {
        const response = await api.get(`contacts/${id}/`);
        return response.data;
    },

    addContact: async (data) => {
        const response = await api.post("contacts/", data);
        return response.data;
    },

    updateContact: async (id, data) => {
        const response = await api.put(`contacts/${id}/`, data);
        return response.data;
    },

    toggleFavorite: async (contact) => {
        const response = await api.put(`contacts/${contact.id}/`, {
            ...contact,
            is_favorite: !contact.is_favorite,
        });
        return response.data;
    },

    deleteContact: async (id) => {
        await api.delete(`contacts/${id}/`);
    },
};

export default contactService;