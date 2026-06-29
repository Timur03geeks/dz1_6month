import axios from "axios";

const API = "https://api.escuelajs.co/api/v1/products";

export const getProducts = async () => {
    const { data } = await axios.get(API);
    return data;
}

export const getProduct = async (id) => {
    const { data } = await axios.get(`${API}/${id}`);
    return data;
}