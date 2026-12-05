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

export const createItem = async (item) => {
    const data = await api.post("/items/create/", item);
    return data;
}

export const updateItem = async (itemId, payload) => {   
    const data = await api.patch(`/items/${itemId}/update/`, payload);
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
    console.log("Right before api: ", storefrontId)
    await api.delete(`/storefronts/${storefrontId}/delete/`);
};

