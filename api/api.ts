import axios from "axios"


const api = axios.create({
      baseURL: "http://localhost:5000/api",
});

// attached the jwt in every request sends from frontend
api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const userData = localStorage.getItem("user");

    if (userData) {
      const token = JSON.parse(userData).token;
      // Use standard header assignment
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  // FIX: Only apply Content-Type to writing requests (POST, PUT, PATCH)
  // GET requests should NEVER have a Content-Type header
  const method = config.method?.toLowerCase();
  if (method === "post" || method === "put" || method === "patch") {
    if (!(config.data instanceof FormData)) {
      config.headers["Content-Type"] = "application/json";
    }
  }

  return config;
});


// // Response Interceptor (Handles the 401 Unauthorized)
// api.interceptors.response.use(
//   (response) => {
//     // If the request succeeds, just pass the response along
//     return response;
//   },
//   (error) => {
//     // Check if the error response exists and matches your backend structure
//     if (error.response && (error.response.status === 401 || error.response.data?.stCode === 401)) {
//       if (typeof window !== "undefined") {
//         // Clear the user data from localStorage
//         localStorage.removeItem("user");

//         // Redirect the user back to the login page
//         window.location.href = "/"; 
//       }
//     }

//     // Still reject the promise so your calling function knows it failed
//     return Promise.reject(error);
//   }
// );


// Response Interceptor (Optional: Only if you want global handling later)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Just pass the error along so your catch block in the component can read it
    return Promise.reject(error);
  }
);

export default api