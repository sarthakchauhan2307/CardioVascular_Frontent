import axios from 'axios';

const api = axios.create({
    baseURL: 'https://cardiovascular-backend.onrender.com',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const checkRisk = async (data) => {
    try {
        const response = await api.post('/predict', data);
        return response.data;
    } catch (error) {
        console.error("Error connecting to backend:", error);
        throw error;
    }
};

export default api;
