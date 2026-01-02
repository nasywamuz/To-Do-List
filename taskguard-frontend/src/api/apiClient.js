const API_URL = import.meta.env.VITE_API_BASE_URL;

export const request = async (endpoint, options = {}) => {
  const token = localStorage.getItem("userToken");
  
  const headers = {
    "Content-Type": "application/json"
  };

  if (token) {
    headers["Authorization"] = "Bearer " + token;
  }

  if (options.headers) {
    Object.assign(headers, options.headers);
  }

  const response = await fetch(API_URL + endpoint, {
    method: options.method || "GET",
    headers: headers,
    body: options.body
  });

  const result = await response.json();

  if (response.ok === false) {
    let errorMessage = "An error occurred";
    if (result.message) {
      errorMessage = result.message;
    }
    throw new Error(errorMessage);
  }

  return result;
};