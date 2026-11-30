// app.js - DOM Logic
import { fetchProducts } from "./api.js";

const grid = document.getElementById("dashboard-grid");
const searchInput = document.getElementById("searchInput");
const errorBanner = document.getElementById("errorBanner");

let allProducts = [];
let currentCategory = "all";

async function init() {
  try {
    grid.innerHTML = "<p>Loading... ⏳</p>";
    allProducts = await fetchProducts();
    render(allProducts);
  } catch (err) {
    errorBanner.textContent = "⚠️ Data load aagala. Internet check panni refresh pannunga.";
    errorBanner.style.display = "block";
    grid.innerHTML = "";
  }
}

function render(list) {
  grid.innerHTML = list.map(p => `
    <div class="card">
      <img src="${p.image}" style="width:100%;height:150px;object-fit:contain">
      <h3>${p.title.slice(0,40)}</h3>
      <p>₹ ${(p.price * 83).toFixed(0)} | ${p.category}</p>
    </div>
  `).join("");
}

searchInput?.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  const filtered = allProducts.filter(p => p.title.toLowerCase().includes(q));
  render(filtered);
});

init();
