import api from "../../../utils/axios";

export const updateUser = async (userData) => {
  const data = await api.patch("/users/update/", userData);
  return data;
};