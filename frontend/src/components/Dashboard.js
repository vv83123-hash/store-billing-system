import React, { useState } from "react";
import ProductForm from "./ProductForm";
import ProductList from "./ProductList";
import BillingForm from "./BillingForm";
import BillHistory from "./BillHistory";

export default function Dashboard({ user }) {
  const [view, setView] = useState("products");

  return (
    <div className="container">
      <h1>Welcome, {user.username}</h1>
      <div className="mb-3">
        <button className="btn btn-secondary me-2" onClick={() => setView("products")}>Products</button>
        <button className="btn btn-secondary me-2" onClick={() => setView("billing")}>Billing</button>
        <button className="btn btn-secondary" onClick={() => setView("history")}>Bill History</button>
      </div>

      {view === "products" && <>
        <ProductForm />
        <ProductList />
      </>}

      {view === "billing" && <BillingForm />}
      {view === "history" && <BillHistory />}
    </div>
  );
}
