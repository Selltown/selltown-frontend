import api from "../../../utils/axios";

export const fetchStorefrontItems = async (slug, page = 1) => {
    const data = await api.get(`/items/storefront/${slug}/`, {
        params: { page }
    });
    return data;
}

export const fetchStorefrontData = async (slug) => {
    const data = await api.get(`/storefronts/by-slug/${slug}/`);
    return data;
}

export const updateStorefront = async (id, name) => {
    const data = await api.patch(`/storefronts/${id}/update/`, {name});
    return data;
}

export const createItem = async ({ name, price, description, status, storefront, image}) => {
    const formData = new FormData()
    formData.append("name" , name);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("status", status);
    formData.append("storefront", storefront);
    if (image) formData.append("image", image);
    
    const data = await api.post("/items/create/", formData);
    return data;
}

export const updateItem = async (itemId, { name, price, description, status, image }) => {  
    const formData = new FormData()
    formData.append("name" , name);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("status", status);
    if (image) formData.append("image", image); 

    const data = await api.patch(`/items/${itemId}/update/`, formData);
    return data;
}

export const getItem = async (itemId) => {
    const data = await api.get(`/items/${itemId}/detail/`);
    return data;
}

export const deleteItem = async (itemId) => {
    await api.delete(`/items/${itemId}/delete/`);
};

export const deleteStorefront = async (storefrontId) => {
    await api.delete(`/storefronts/${storefrontId}/delete/`);
};

