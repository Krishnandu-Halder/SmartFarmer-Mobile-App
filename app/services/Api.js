// app/services/Api.js
import axios from 'axios';

const API_BASE = 'http://YOUR_BACKEND_IP:5000'; // Replace with your backend host or ngrok URL

const api = axios.create({
  baseURL: API_BASE,
  timeout: 20000,
});

export async function detectDisease(imageUri) {
  const form = new FormData();
  form.append('file', {
    uri: imageUri,
    name: 'photo.jpg',
    type: 'image/jpeg',
  });

  const res = await api.post('/disease/predict', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
}

export async function getCropRecommendation(payload) {
  const res = await api.post('/crop/recommend', payload);
  return res.data;
}

export async function getPrice(crop) {
  const res = await api.get(`/price/${encodeURIComponent(crop)}`);
  return res.data;
}

export default api;
