import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../contex/AppContex"; // Adjust the import path as necessary
const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axios.get(
          backendUrl + "/api/admin/transactions",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
          }
        );
        console.log("Fetched transactions:", response.data);
        setTransactions(response.data.transactions || []);
      } catch (error) {
        console.error("Error fetching transactions:", error);
        setTransactions([]);
      } finally {
        setLoading(false); // <-- Move this inside the async function
      }
    };
    fetchTransactions();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Transactions</h2>
      {loading ? (
        <div>Loading...</div>
      ) : transactions.length === 0 ? (
        <div>No transactions found.</div>
      ) : (
        <table className="min-w-full bg-white border">
          <thead>
            <tr>
              <th className="py-2 px-4 border">Username</th>
              <th className="py-2 px-4 border">Type</th>
              <th className="py-2 px-4 border">Amount</th>
              <th className="py-2 px-4 border">Status</th>
              <th className="py-2 px-4 border">Account Balance</th>
              <th className="py-2 px-4 border">Date/Time</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, idx) => (
              <tr key={idx}>
                <td className="text-ccenter px-4 py-2 border">
                  {tx.userName || "N/A"}
                </td>
                <td className="text-ccenter px-4 py-2 border">{tx.type}</td>
                <td className="text-ccenter px-4 py-2 border">{tx.amount}</td>
                <td
                  className={`px-4 py-2 border text-ccenter ${
                    tx.status === "pending"
                      ? "text-yellow-500"
                      : tx.status === "approved"
                      ? "text-green-500"
                      : tx.status === "rejected"
                      ? "text-red-500"
                      : ""
                  }`}
                >
                  {tx.status}
                </td>
                <td className="px-4 py-2 border">{tx.wallet}</td>
                <td className="px-4 py-2 border">
                  {tx.date ? new Date(tx.date).toLocaleString() : "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Transactions;
