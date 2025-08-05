import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl } from "../contex/AppContex";

const Customers = () => {
  const [users, setUsers] = useState([]);
  const [creditAmount, setCreditAmount] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(backendUrl + "/api/admin/users", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        });
        console.log("Fetched users:", response.data.users);

        setUsers(response.data.users);
      } catch (error) {
        console.log(error);
      }
    };
    fetchUsers();
  }, []);

  const handleCredit = async (userId) => {
    if (!creditAmount[userId] || isNaN(creditAmount[userId])) return;
    setLoading(true);
    try {
      await axios.post(
        `${backendUrl}/api/admin/users/${userId}/credit`,
        { amount: creditAmount[userId] },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );
      setUsers((prev) =>
        prev.map((u) =>
          u._id === userId
            ? { ...u, wallet: Number(u.wallet) + Number(creditAmount[userId]) }
            : u
        )
      );
      setCreditAmount((prev) => ({ ...prev, [userId]: "" }));
    } catch (error) {
      console.error("Error crediting wallet:", error);
      alert("Failed to credit wallet");
    }
    setLoading(false);
  };

  return (
    <>
      <p className="mb-3 pl-2 text-lg font-bold">Customers List</p>
      <div className="flex flex-col gap-2">
        <div className="hidden md:grid grid-cols-[1fr_2fr_2fr_1fr_2fr] items-center py-1 px-2 bg-gray-100 text-sm">
          <b>S/N</b>
          <b>Username</b>
          <b>Phone Number</b>
          <b>Wallet</b>
          <b>Action</b>
        </div>

        {!users || users.length === 0 ? (
          <div className="py-2 px-2 border border-gray-200 rounded-md text-sm">
            No users found
          </div>
        ) : (
          users.map((user, index) => (
            <div
              key={user._id}
              className="grid md:grid-cols-[1fr_2fr_2fr_1fr_2fr] grid-cols-[1fr_2fr_2fr] items-center gap-2 py-2 px-2 border border-gray-200 rounded-md text-sm"
            >
              <p>{index + 1}</p>
              <p>{user.userName}</p>
              <p>{user.phoneNumber}</p>
              <p>{user.wallet}</p>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Amount"
                  value={creditAmount[user._id] || ""}
                  onChange={(e) =>
                    setCreditAmount({
                      ...creditAmount,
                      [user._id]: e.target.value,
                    })
                  }
                  className="border border-gray-300 rounded-md px-2 py-1 text-sm"
                />
                <button
                  onClick={() => handleCredit(user._id)}
                  className="bg-blue-500 text-white rounded-md px-4 py-1 text-sm"
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Credit"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Customers;
