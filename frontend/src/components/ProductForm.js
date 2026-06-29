import React, { useState } from "react";
import axios from "axios";

export default function ProductForm() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [message, setMessage] = useState("");

  const handleAddProduct = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/products", {
        name, category, price: Number(price), stock: Number(stock)
      });
      setMessage("Product added successfully!");
      setName(""); setCategory(""); setPrice(""); setStock("");
    } catch (err) {
      setMessage(err.response?.data?.error || "Error adding product");
    }
  };

  return (
    <div className="container mb-4">
      <h3>Add Product</h3>
      <input className="form-control mb-2" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input className="form-control mb-2" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
      <input className="form-control mb-2" type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
      <input className="form-control mb-2" type="number" placeholder="Stock" value={stock} onChange={e => setStock(e.target.value)} />
      <button className="btn btn-success" onClick={handleAddProduct}>Add Product</button>
      {message && <p className="mt-2">{message}</p>}
    </div>
  );
}
