import React, { useEffect, useState } from "react";
import axios from "axios";

export default function BillHistory() {
  const [bills, setBills] = useState([]);

  const fetchBills = async () => {
    const res = await axios.get("http://localhost:5000/api/bills");
    setBills(res.data);
  };

  useEffect(() => { fetchBills(); }, []);

  return (
    <div className="container mb-4">
      <h3>Bill History</h3>
      {bills.map(bill => (
        <div key={bill._id} className="border mb-2 p-2">
          <p><strong>Date:</strong> {new Date(bill.date).toLocaleString()}</p>
          <ul>
            {bill.products.map(p => (
              <li key={p.productId._id}>{p.productId.name} x {p.quantity} = ${p.price*p.quantity}</li>
            ))}
          </ul>
          <p><strong>Total:</strong> ${bill.total}</p>
        </div>
      ))}
    </div>
  );
}
