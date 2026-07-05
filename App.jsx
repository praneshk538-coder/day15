import { useEffect, useState } from "react";

const App = () => {
  // State 1 - Store Products
  const [products, setProducts] = useState([]);

  // State 2 - Search
  const [search, setSearch] = useState("");

  // State 3 - Category
  const [category, setCategory] = useState("");

  // State 4 - Sorting
  const [sort, setSort] = useState("");

  // Fetch API
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  // Get Categories
  const categories = [...new Set(products.map((item) => item.category))];

  // Search + Category + Sorting
  const filteredProducts = [...products]
    .filter((item) => {
      const searchMatch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =
        category === "" || item.category === category;

      return searchMatch && categoryMatch;
    })
    .sort((a, b) => {
      if (sort === "low") {
        return a.price - b.price;
      } else if (sort === "high") {
        return b.price - a.price;
      }
      return 0;
    });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dummy JSON Products</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search Product"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      {/* Category */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>

        {categories.map((cat, index) => (
          <option key={index} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <br />
      <br />

      {/* Sorting */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort By Price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>

      <hr />

      {filteredProducts.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid gray",
            marginBottom: "10px",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <img
            src={item.thumbnail}
            alt={item.title}
            width="120"
          />

          <h3>{item.title}</h3>

          <p>
            <strong>Category:</strong> {item.category}
          </p>

          <p>
            <strong>Price:</strong> ${item.price}
          </p>

          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default App;