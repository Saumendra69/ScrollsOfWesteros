import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000"
});

export const fetchCharacters = async () => {
  const res = await API.get("/characters");
  return res.data;
};

export const sendMessage = async (payload) => {
  const res = await API.post("/chat", payload);
  return res.data;
};

export const saveChat = async (payload) => {
  const res = await API.post("/save", payload);
  return res.data;
};

export const fetchSaves = async () => {
  const res = await API.get("/saves");
  return res.data;
};

export const loadSave = async (saveName) => {
  const res = await API.get(`/load/${saveName}`);
  return res.data;
};