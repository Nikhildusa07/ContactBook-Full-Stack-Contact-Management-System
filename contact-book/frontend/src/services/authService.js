import api from "../api/axios";

const authService = {

    register: async (data) => {
        const response = await api.post("register/", data);
        return response.data;
    },

    login: async (data) => {
        const response = await api.post("login/", data);
        return response.data;
    },

    logout: async () => {
        const response = await api.post("logout/");
        return response.data;
    },

    profile: async () => {
        const response = await api.get("profile/");
        return response.data;
    },

    forgotPassword: async (data) => {
        const response = await api.post("forgot-password/", data);
        return response.data;
    },

    resetPassword: async (uid, token, data) => {
        const response = await api.post(
            `reset-password/${uid}/${token}/`,
            data
        );
        return response.data;
    },

    changePassword: async (data) => {
        const response = await api.post("change-password/", data);
        return response.data;
    },

};

export default authService;