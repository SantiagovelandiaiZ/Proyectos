document.getElementById("searchButton").addEventListener("click", function () {
  const query = document.getElementById("searchInput").value;
  if (query.trim() === "") return;

  searchBooks(query);
});

function searchBooks(query) {
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "<p>Buscando libros...</p>";

  fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`)
    .then((res) => res.json())
    .then((data) => {
      resultsDiv.innerHTML = ""; // limpiar resultados anteriores

      if (!data.items || data.items.length === 0) {
        resultsDiv.innerHTML = "<p>No se encontraron resultados.</p>";
        return;
      }

      data.items.forEach((item) => {
        const book = item.volumeInfo;
        const bookDiv = document.createElement("div");
        bookDiv.classList.add("book");

        bookDiv.innerHTML = `
          <img src="${book.imageLinks?.thumbnail || ''}" alt="Portada del libro" />
          <h3>${book.title}</h3>
          <p><strong>Autor(es):</strong> ${book.authors?.join(", ") || "No disponible"}</p>
          <p>${book.description?.substring(0, 200) || "Sin descripción"}...</p>
        `;

        resultsDiv.appendChild(bookDiv);
      });
    })
    .catch((error) => {
      resultsDiv.innerHTML = "<p>Error al buscar libros.</p>";
      console.error("Error:", error);
    });
}
