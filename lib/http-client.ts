import axios from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:3001";

export const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 4500,
  headers: {
    "Content-Type": "application/json",
  },
});

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.code === "ECONNABORTED") {
      error.message = "Request timed out. Showing cached or fallback data.";
    }

    return Promise.reject(error);
  },
);
