/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useCallback } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // refresh access token using refresh cookie
  const refreshToken = useCallback(async () => {
    try {
      const res = await axios.post(
        "/api/auth/refresh",
        {},
        { withCredentials: true },
      );

      setAccessToken(res.data.accessToken);
      return res.data.accessToken;
    } catch {
      setAccessToken(null);
      setUser(null);
      return null;
    }
  }, []);

  const userAuthentication = async () => {
    try {
      setIsLoading(true);

      let token = accessToken;

      // if no access token, create from refresh token
      if (!token) {
        token = await refreshToken();
      }

      if (!token) {
        setUser(null);
        return;
      }

      const response = await axios.get("/api/auth/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      setUser(response.data.userData);
    } catch (error) {
      console.log(
        "Error fetching user:",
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const requestInterceptor = axios.interceptors.request.use(
      (config) => {
        if (
          accessToken &&
          !config.url.includes("/refresh") &&
          !config.url.includes("/login") &&
          !config.url.includes("/register")
        ) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    const responseInterceptor = axios.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;
        if (
          error.response?.status === 401 &&
          !originalRequest._retry &&
          !originalRequest.url.includes("/refresh") &&
          !originalRequest.url.includes("/login")
        ) {
          originalRequest._retry = true;
          try {
            const newToken = await refreshToken();
            // ensure it's a valid string token
            if (newToken && typeof newToken === "string") {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return axios(originalRequest);
            }
          } catch (refreshError) {
            console.error("Refresh token failed", refreshError);
          }
        }
        return Promise.reject(error);
      },
    );

    return () => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, [accessToken, refreshToken]);

  const LoginUser = async (email, password) => {
    const res = await axios.post(
      "/api/auth/login",
      { email, password },
      { withCredentials: true },
    );

    const token = res.data.accessToken;

    setAccessToken(token);

    const response = await axios.get("/api/auth/user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });

    setUser(response.data.userData);

    return res.data;
  };

  const LogoutUser = async () => {
    try {
      await axios.post("/api/auth/logout", {}, { withCredentials: true });

      setAccessToken(null);
      setUser(null);
    } catch (error) {
      console.log("Logout error:", error.response?.data || error.message);
    }
  };

  const isLoggedIn = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn,
        isLoading,
        accessToken,
        LoginUser,
        LogoutUser,
        userAuthentication,
        refreshToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const authContextValue = useContext(AuthContext);

  if (!authContextValue) {
    throw new Error("useAuth used outside provider");
  }

  return authContextValue;
};
