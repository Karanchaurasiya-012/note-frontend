import axios from "axios";

const api = axios.create({
  baseURL: "https://note-backend-exi9.onrender.com/api/notes",
});

export default api;
