const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsDiv = document.getElementById("results");

searchBtn.addEventListener("click", searchBooks);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchBooks();
  }
});

async function searchBooks() {
  const query = searchInput.value.trim();
  resultsDiv.innerHTML = "";

  if (!query) {
    resultsDiv.innerHTML = "<p>Please enter a book title.</p>";
    return;
  }
  const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}`;
  resultsDiv.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    if (!data.docs || data.docs.length === 0) {
      resultsDiv.innerHTML = "<p>No books found.</p>";
      return;
    }

    resultsDiv.innerHTML = "";

    data.docs.slice(0, 20).forEach((book) => {
      const authors = book.author_name ? book.author_name.join(", ") : "Unknown";
      const cover = book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : "https://via.placeholder.com/128x180?text=No+Cover";

      const card = document.createElement("div");
      card.className = "bookCard";
      card.innerHTML = `
        <img src="${cover}" alt="${book.title}" />
        <div class="meta">
          <h3>${book.title}</h3>
          <p class="small">By ${authors}</p>
          <p class="small">First published: ${book.first_publish_year || "—"}</p>
          <a href="https://openlibrary.org${book.key}" target="_blank">View Book</a>
        </div>
      `;
      resultsDiv.appendChild(card);
    });
  } 
  catch (error) {
  console.error("Error fetching data:", error);
  resultsDiv.innerHTML = "<p class='error'>Failed to fetch book results.</p>";
}
}
