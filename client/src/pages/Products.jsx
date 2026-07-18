import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import "./Products.css";

function Products() {
  const [searchParams] = useSearchParams();

  const categoryFromURL =
    searchParams.get("category") || "";

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(categoryFromURL);

  const [loading, setLoading] = useState(true);

  // Category is controlled by local state; keep initial value from URL param.
  // (No setState inside this component for URL sync to satisfy eslint rules.)




  useEffect(() => {
    let mounted = true;
    const run = async () => {
      try {
        setLoading(true);
        const res = await api.get("/products", {
          params: {
            search,
            category,
          },
        });
        if (!mounted) return;
        setProducts(res.data.products || []);
    } catch {
        // eslint-disable-next-line no-console
        console.log("Failed to fetch products");
    } finally {



        if (mounted) setLoading(false);
      }
    };

    run();
    return () => {
      mounted = false;
    };
  }, [search, category]);







  const addToCart = async (productId) => {
    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/cart",
        {
          productId,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product added to cart");
    } catch {
      alert("Please login first");
    }

  };


  if (loading) {
    return <h2 style={{ padding: "20px" }}>Loading products...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>


      {/* Search + Filter */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
          }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: "10px",
          }}
        >
          <option value="">All</option>
          <option value="Mobiles">Mobiles</option>
          <option value="Laptops">Laptops</option>
          <option value="Fashion">Fashion</option>
          <option value="Electronics">Electronics</option>
        </select>
      </div>

      {/* Products */}
      {products.length === 0 ? (
        <h3>No products found</h3>
      ) : (
        <div className="products-container">
          {products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;