import { request } from "./apiClient";

export const loginApi = async (email, password) => {
  const data = await request("/users/login", {
    method: "POST",
    body: JSON.stringify({ 
      email: email, 
      password: password 
    }),
  });
  return data;
};

export const registerApi = async (username, email, password) => {
  const data = await request("/users/register", {
    method: "POST",
    body: JSON.stringify({ 
      username: username, 
      email: email, 
      password: password 
    }),
  });
  return data;
};