
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

async function authRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}/api/auth${endpoint}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Terjadi kesalahan. Silakan coba lagi.");
  }

  return data;
}

const authService = {
  register: (userData) =>
    authRequest("/register", {
      method: "POST",
      body: JSON.stringify(userData),
    }),

  login: (email, password, portal = "public") =>
    authRequest("/login", {
      method: "POST",
      body: JSON.stringify({ email, password, portal }),
    }),

  getCurrentUser: () =>
    authRequest("/me", {
      method: "GET",
    }),

  logout: () =>
    authRequest("/logout", {
      method: "POST",
    }),
};

export default authService;
