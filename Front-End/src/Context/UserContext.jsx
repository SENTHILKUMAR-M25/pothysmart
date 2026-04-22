import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  // ======================
  // LOAD USER ON REFRESH
  // ======================
  useEffect(() => {
    const savedUser = sessionStorage.getItem("user");
    const savedToken = sessionStorage.getItem("token");

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedToken) setToken(savedToken);
  }, []);

  // ======================
  // SESSION ID
  // ======================
  const getSessionId = () => {
    let id = sessionStorage.getItem("sessionId");
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem("sessionId", id);
    }
    return id;
  };

  // ======================
  // LOGIN
  // ======================
  const loginUser = async (email, password) => {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      { email, password }
    );

    setUser(res.data.user);
    setToken(res.data.token);

    // ✅ SAVE IN STORAGE (MOST IMPORTANT)
    sessionStorage.setItem("user", JSON.stringify(res.data.user));
    sessionStorage.setItem("token", res.data.token);

    await axios.post("http://localhost:5000/api/cart/merge", {
      userId: res.data.user._id,
      sessionId: getSessionId(),
    });

    return res.data;
  };

  // ======================
  // LOGOUT
  // ======================
  const logout = () => {
    setUser(null);
    setToken(null);

    sessionStorage.removeItem("user");
    sessionStorage.removeItem("token");
  };

  return (
    <UserContext.Provider
      value={{
        user,
        token,
        setUser,
        setToken,
        loginUser,
        logout,
        cartCount,
        getSessionId,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);