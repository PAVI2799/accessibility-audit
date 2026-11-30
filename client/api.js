// api.js - REST API calls mattum inga
const API_URL = "https://fakestoreapi.com/products";

export async function fetchProducts() {
  const cached = localStorage.getItem("products_cache");
  if (cached) return JSON.parse(cached);

  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("API failed");
  const data = await res.json();
  localStorage.setItem("products_cache", JSON.stringify(data));
  return data;
}
