// import { createContext, useContext, useEffect, useState } from "react";

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loggedIn = localStorage.getItem("adminLoggedIn");

//     setIsAuthenticated(loggedIn === "true");
//     setLoading(false);
//   }, []);

//   const login = (username, password) => {
//     // Demo admin credentials
//     if (username === "admin" && password === "admin123") {
//       localStorage.setItem("adminLoggedIn", "true");
//       setIsAuthenticated(true);
//       return true;
//     }

//     return false;
//   };

//   const logout = () => {
//     localStorage.removeItem("adminLoggedIn");
//     setIsAuthenticated(false);
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         isAuthenticated,
//         loading,
//         login,
//         logout,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   return useContext(AuthContext);
// }

import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loggedIn = localStorage.getItem("adminLoggedIn");

    if (loggedIn === "true") {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }

    setLoading(false);
  }, []);

  function login(username, password) {
    if (username === "admin" && password === "Admin@12345") {
      localStorage.setItem("admin_token", "admin-demo-token");
      setIsAuthenticated(true);
      return true;
    }

    return false;
  }

  function logout() {
    localStorage.removeItem("admin_token");
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}