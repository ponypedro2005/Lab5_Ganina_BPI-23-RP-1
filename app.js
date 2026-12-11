// Главный файл: обработчики событий и логика каталога
import { products } from "./data.js";
import { renderProducts, renderCategories, updateCount } from "./ui.js";

const searchInput = document.querySelector("#searchInput");
const categorySelect = document.querySelector("#categorySelect");
const sortSelect = document.querySelector("#sortSelect");
const productsContainer = document.querySelector("#productsContainer");
const productsCount = document.querySelector("#productsCount");

renderCategories(products, categorySelect);

function updateCatalog() {
  const searchText = searchInput.value.trim().toLocaleLowerCase("ru");
  const selectedCategory = categorySelect.value;
  const sortOrder = sortSelect.value;

  let filteredProducts = products.filter(product => {
    const matchesName = product.name.toLocaleLowerCase("ru").includes(searchText);
    const matchesCategory = selectedCategory === "Все" ||
      product.category === selectedCategory;

    return matchesName && matchesCategory;
  });

  if (sortOrder === "asc") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "desc") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  renderProducts(filteredProducts, productsContainer);
  updateCount(filteredProducts.length, productsCount);
}

searchInput.addEventListener("input", updateCatalog);
categorySelect.addEventListener("change", updateCatalog);
sortSelect.addEventListener("change", updateCatalog);

// Первоначальное отображение всего каталога
updateCatalog();
