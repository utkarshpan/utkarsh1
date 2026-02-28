async function searchProduct() {
  const query = document.getElementById("searchInput").value;
  const results = document.getElementById("results");

  results.innerHTML = "";

  if (!query) {
    alert("Please enter a product name");
    return;
  }

  try {
    const response = await fetch(`http://127.0.0.1:5000/search?q=${query}`);
    const products = await response.json();

    if (products.length === 0) {
      results.innerHTML = `<tr><td colspan="5">No products found</td></tr>`;
      return;
    }

    products.forEach(product => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${product.title}</td>
        <td>${product.brand || "N/A"}</td>
        <td>₹ ${product.price}</td>
        <td>${product.rating}</td>
        <td>${product.stock}</td>
      `;

      results.appendChild(row);
    });

  } catch (error) {
    results.innerHTML = `<tr><td colspan="5">Error fetching data</td></tr>`;
  }
}