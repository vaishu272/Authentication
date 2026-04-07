/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // We are dynamically checking with the server via the httpOnly cookie.
  const userAuthentication = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get("/api/auth/user", {
        withCredentials: true,
      });

      if (response.status === 200) {
        // Extract user data from backend response
        setUser(response.data.userData);
      }
    } catch (error) {
      console.log(
        "Error fetching user data or unauthorized:",
        error.response?.data || error.message,
      );
      // No active user / not logged in
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    userAuthentication();
  }, []);

  const LogoutUser = async () => {
    // Note: To fully log out, you may want to also build a backend endpoint
    // to clear the httpOnly cookie if you want to strictly prevent token reuse,
    // but in many designs, clearing state is sufficient combined with an expired token.
    try {
      await axios.post("/api/auth/logout", {}, { withCredentials: true });

      setUser(null);
    } catch (error) {
      console.log("Logout error:", error.response?.data || error.message);
    }
  };

  const isLoggedIn = !!user;

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        user,
        isLoading,
        userAuthentication,
        LogoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const authContextValue = useContext(AuthContext);
  if (!authContextValue) {
    throw new Error("useAuth used outside of the Provider");
  }
  return authContextValue;
};
