import axios from "axios";
import { useAuth } from "@/store/useAuth";

const USER_SERVICE = process.env.NEXT_PUBLIC_USER_API || "http://localhost:8001";
const STOCK_SERVICE = process.env.NEXT_PUBLIC_STOCK_API || "http://localhost:8002";

const api = () => {
  const { token } = useAuth.getState();
  return axios.create({
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
};

export const login = async (username, password) => {
  const res = await axios.post(`/api/auth/login`, new URLSearchParams({
    username, password
  }));
  return res.data;
};

export const register = async (username, password, full_name) => {
  const res = await axios.post(`/api/auth/register`, { username, password, full_name });
  return res.data;
};

export const getPortfolio = async () => {
  const res = await api().get(`${STOCK_SERVICE}/portfolio`);
  return res.data;
};

export const buyStock = async (symbol, qty) => {
  const res = await api().post(`${STOCK_SERVICE}/orders/buy`, { symbol, qty });
  return res.data;
};

export const sellStock = async (symbol, qty) => {
  const res = await api().post(`${STOCK_SERVICE}/orders/sell`, { symbol, qty });
  return res.data;
};

export const latestPrice = async (symbol) => {
  const res = await api().get(`${STOCK_SERVICE}/tick/latest/${symbol}`);
  return res.data;
};
