import api from "../../../utils/axios";

export const updateUser = async (userData) => {
  const data = await api.patch("/users/update/", userData);
  return data;
};

export const sendOtp = async (phone) => {
  const data = await api.post("/users/send-otp/", phone);
  return data;
}

export const verifyPhone = async (userData) => {
    const data = await api.post('/users/phone-number-verification/', userData);
    return data;
};