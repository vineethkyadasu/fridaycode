import axios from "axios";

export const api = axios.create({
  baseURL: "https://fridaycode-cms.onrender.com/api",
});
