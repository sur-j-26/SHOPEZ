import { useEffect, useState } from "react";
import api from "../services/api";

function Admin() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });



  useEffect(() => {
    let mounted = true;
    const run = async () => {
      try {
        const res = await api.get("/products");
        if (mounted) setProducts(res.data.products);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error);
      }
    };

    run();
    return () => {
      mounted = false;
    };
  }, []);


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const addProduct = async () => {
    const token = localStorage.getItem("token");

    await api.post("/products", form, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    alert("Product added");
  };


  const deleteProduct = async (id) => {
    const token = localStorage.getItem("token");

    await api.delete(`/products/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const res = await api.get("/products");
    setProducts(res.data.products);
  };


  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>

      {/* ADD PRODUCT FORM */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          maxWidth: "600px",
        }}
      >
        <input name="title" placeholder="Title" onChange={handleChange} />
        <input name="description" placeholder="Description" onChange={handleChange} />
        <input name="price" placeholder="Price" onChange={handleChange} />
        <input name="category" placeholder="Category" onChange={handleChange} />
        <input name="image" placeholder="Image URL" onChange={handleChange} />
        <input name="stock" placeholder="Stock" onChange={handleChange} />
      </div>

      <button
        onClick={addProduct}
        style={{
          marginTop: "10px",
          padding: "10px",
          background: "black",
          color: "white",
          border: "none",
        }}
      >
        Add Product
      </button>

      {/* PRODUCT LIST */}
      <h2 style={{ marginTop: "30px" }}>All Products</h2>

      {products.map((p) => (
        <div
          key={p._id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "10px",
            border: "1px solid #ddd",
            marginTop: "10px",
          }}
        >
          <span>{p.title}</span>

          <button
            onClick={() => deleteProduct(p._id)}
            style={{
              background: "red",
              color: "white",
              border: "none",
              padding: "5px 10px",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Admin;