// services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/webhook",
});

export const getUsers = () => API.get("/users");
export const getMessages = (phone : any) => API.get(`/messages/${phone}`);
export const sendMessage = (data : any) => API.post("/send", data);