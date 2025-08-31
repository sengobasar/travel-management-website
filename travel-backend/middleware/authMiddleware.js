// ✅ Frontend API file (no mongoose here!)
import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000",
});

export const bookPackage = async (bookingData) => {
  try {
    const res = await api.post("/api/bookings", bookingData);
    return res.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || "Booking failed");
  }
};
