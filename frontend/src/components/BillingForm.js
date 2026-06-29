import React, { useState, useEffect } from "react";
import axios from "axios";
import $ from "jquery";
import html2pdf from "html2pdf.js";

export default function BillingForm() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");
  const [billData, setBillData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products").then(res => setProducts(res.data));
  }, []);

  const addToCart = (product) => {
    const existing = cart.find(c => c.productId === product._id);
    if (existing) {
      setCart(cart.map(c => c.productId === product._id ? {...c, quantity: c.quantity+1} : c));
    } else {
      setCart([...cart, { productId: product._id, name: product.name, price: product.price, quantity: 1 }]);
    }
  };

  const createBill = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/bills", {
        products: cart.map(c => ({ productId: c.productId, quantity: c.quantity, price: c.price }))
      });
      setMessage("Bill created successfully!");
      setBillData(res.data);
      setCart([]);
    } catch (err) {
      setMessage(err.response?.data?.error || "Error creating bill");
    }
  };

  const printInvoice = () => {
    if (!billData) return alert("No bill to print");
    const element = document.getElementById("invoice");
    html2pdf(element, {
      margin: 10,
      filename: `Invoice_${new Date().getTime()}.pdf`,
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
    });
  };

  return (
    <div className="container mb-4">
      <h3>Billing</h3>
      <div className="mb-2">
        {products.map(p => (
          <button key={p._id} className="btn btn-outline-primary me-2 mb-2" onClick={() => addToCart(p)}>
            {p.name} (${p.price})
          </button>
        ))}
      </div>

      <h4>Cart</h4>
      <ul>
        {cart.map(c => <li key={c.productId}>{c.name} x {c.quantity} = ${c.price*c.quantity}</li>)}
      </ul>

      <button className="btn btn-success me-2" onClick={createBill}>Create Bill</button>
      <button className="btn btn-secondary" onClick={printInvoice}>Print Invoice</button>
      {message && <p className="mt-2">{message}</p>}

      {billData && (
        <div id="invoice" style={{ padding: "20px", border: "1px solid #333", marginTop: "20px", background: "#fff" }}>
          <h2 style={{ textAlign: "center" }}>Store Invoice</h2>
          <p><strong>Date:</strong> {new Date(billData.date).toLocaleString()}</p>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ border: "1px solid #000", padding: "5px" }}>Product</th>
                <th style={{ border: "1px solid #000", padding: "5px" }}>Qty</th>
                <th style={{ border: "1px solid #000", padding: "5px" }}>Price</th>
                <th style={{ border: "1px solid #000", padding: "5px" }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {billData.products.map(p => (
                <tr key={p.productId._id}>
                  <td style={{ border: "1px solid #000", padding: "5px" }}>{p.productId.name}</td>
                  <td style={{ border: "1px solid #000", padding: "5px" }}>{p.quantity}</td>
                  <td style={{ border: "1px solid #000", padding: "5px" }}>${p.price}</td>
                  <td style={{ border: "1px solid #000", padding: "5px" }}>${p.price*p.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 style={{ textAlign: "right" }}>Total: ${billData.total}</h3>
          <p style={{ textAlign: "center", marginTop: "20px" }}>Thank you for your purchase!</p>
        </div>
      )}
    </div>
  );
}
