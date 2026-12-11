// Функции отображения интерфейса
export function renderProducts(products, container) {
  container.innerHTML = "";

  if (products.length === 0) {
    container.innerHTML = '<div class="empty-state">Товары не найдены</div>';
    return;
  }

  const cards = products.map(product => `
    <article class="product-card">
      <div class="product-top">
        <span class="product-id">Товар №${product.id}</span>
        <span class="category">${product.category}</span>
      </div>
      <h3>${escapeHTML(product.name)}</h3>
      <p class="price">${product.price.toLocaleString("ru-RU")} ₽</p>
    </article>
  `).join("");

  container.innerHTML = cards;
}

export function renderCategories(products, select) {
  const categories = [...new Set(products.map(product => product.category))].sort();
  select.innerHTML = '<option value="Все">Все категории</option>';

  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    select.append(option);
  });
}

export function updateCount(count, element) {
  const word = count === 1 ? "товар" : count >= 2 && count <= 4 ? "товара" : "товаров";
  element.textContent = `${count} ${word}`;
}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}
