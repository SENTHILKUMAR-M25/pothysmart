

import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [cartCount, setCartCount] = useState(0);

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
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    setUser(res.data.user);
    setToken(res.data.token);

    // 🔥 MERGE CART AFTER LOGIN
    await axios.post("http://localhost:5000/api/cart/merge", {
      userId: res.data.user._id,
      sessionId: getSessionId(),
    });

    return res.data;
  };

  // ======================
  // GET CART COUNT
  // ======================
  const fetchCartCount = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/cart", {
        params: {
          userId: user?._id,
          sessionId: user ? null : getSessionId(),
        },
      });

      const count =
        res.data.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;

      setCartCount(count);
    } catch (err) {
      setCartCount(0);
    }
  };

  useEffect(() => {
    fetchCartCount();
  }, [user]);

  return (
    <UserContext.Provider
      value={{
        user,
        token,
        setUser,
        setToken,
        loginUser,
        cartCount,
        getSessionId,
        fetchCartCount,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);