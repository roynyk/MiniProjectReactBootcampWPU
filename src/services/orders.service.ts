import { environtment } from "../constants/environtment";
import type { ICart } from "../types/order";
import { fetchAPI } from "../utils/fetch";
import { getLocalStorage } from "../utils/storage";

export const getOrders = async () => {
  const url = `${environtment.API_URL}/orders?page=1&pageSize=25`;

  const result = await fetchAPI(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${getLocalStorage("auth")}`,
    },
  }).then((data) => data);

  return result;
};

export const getOrderById = async (id: string) => {
  const url = `${environtment.API_URL}/orders/${id}`;
  const result = await fetchAPI(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${getLocalStorage("auth")}`,
    },
  }).then((data) => data);

  return result;
};

export const updateOrder = async (id: string, payload: { status: string }) => {
  const url = `${environtment.API_URL}/orders/${id}`;
  const result = await fetchAPI(url, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${getLocalStorage("auth")}`,
    },
    body: JSON.stringify(payload),
  });
  return result;
};

export const createOrder = async (payload: {
  customerName: string;
  tableNumber: number;
  cart: ICart[];
}) => {
  const url = `${environtment.API_URL}/orders`;
  const result = await fetchAPI(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${getLocalStorage("auth")}`,
    },
    body: JSON.stringify(payload),
  });
  return result;
};
