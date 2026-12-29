
import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api/v1',
    headers: {
        'Content-Type': 'application/json'
    }
});



export const convertPdfToCsv = async (file) => {
    const formData = new FormData();

    formData.append('file', file);

    const response = await api.post('/pdftocsv', formData, {
    headers: {
    "Content-Type" : "multipart/formData",
    },
        responseType : "blob"
    });
    return response.data
};

export const uploadTransaction = async (file) => {
    const formData = new FormData;
    formData.append('file', file);

    const response = await api.post('/transactions/upload', formData, {
        headers: {
            "Content-Type" : "multipart/formData",
        }
    });
    return response.data
}

export default api;