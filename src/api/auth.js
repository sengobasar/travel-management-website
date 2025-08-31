import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000",
});

export const getUserFromLocalStorage = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const login = async (email, password) => {
  try {
    const res = await api.post("/api/auth/login", { email, password });

    const userData = {
      token: res.data.token,
      name: res.data.user.name, // Store user's name
    };

    localStorage.setItem("user", JSON.stringify(userData));
    return res.data;
  } catch (error) {
    throw error.response?.data?.msg || "Login failed";
  }
};

export const register = async (name, email, password) => {
  try {
    const res = await api.post("/api/auth/register", { name, email, password });
    return res.data;
  } catch (error) {
    throw error.response?.data?.msg || "Registration failed";
  }
};

// ❌ Fix the logout function (previous typo)
export const logout = () => {
  localStorage.removeItem("user"); // Fix: "localStoragimport" typo removed
};
