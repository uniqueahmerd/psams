import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { backendUrl } from "../contex/AppContex";
import { io } from "socket.io-client";
import { AppContext } from "../contex/AppContex";

const ManageWithdrawals = () => {
  const [withdrawalRequests, setWithdrawalRequests] = useState([]);
  const { currency } = useContext(AppContext);

  useEffect(() => {
    const socket = io(backendUrl);

    // Listen for new withdrawal requests
    socket.on("newWithdrawalRequest", (data) => {
      console.log("New withdrawal request received:", data);

      // Add the new request to the state
      setWithdrawalRequests((prevRequests) => [...prevRequests, data]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);
  useEffect(() => {
    const fetchWithdrawalRequests = async () => {
      try {
        const response = await axios.get(
          `${backendUrl}/api/admin/withdrawals/pending`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
          }
        );
        console.log("Response from backend:", response.data);

        if (response.data.success) {
          setWithdrawalRequests(response.data.withdrawals); // Ensure the correct field is used
          console.log("Updated withdrawalRequests:", withdrawalRequests);
        } else {
          console.error(
            "Failed to fetch withdrawal requests:",
            response.data.message
          );
        }
      } catch (error) {
        console.error("Error fetching withdrawal requests:", error);
      }
    };

    fetchWithdrawalRequests();
  }, []);

  const handleAction = async (id, action) => {
    if (!id) {
      console.error("Invalid withdrawal request ID:", id);
      return;
    }
    try {
      const response = await axios.post(
        `${backendUrl}/api/admin/withdrawals/${action}/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );

      alert(response.data.message);
      setWithdrawalRequests((prev) =>
        prev.filter((request) => request._id !== id)
      );
    } catch (error) {
      console.error(`Error ${action} withdrawal request:`, error);
    }
  };

  return (
    <div className="p-5">
      <p className="mb-5 text-2xl font-bold text-gray-800">
        Withdrawal Management
      </p>
      {withdrawalRequests && withdrawalRequests.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left">
                  S/N
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Account Name
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Account Number
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Bank Name
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Amount
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {withdrawalRequests.map((request, index) => (
                <tr key={request._id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">
                    {index + 1}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {request.accountName}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {currency} {request.accountNumber}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {request.bankName}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {request.amount}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAction(request._id, "approve")}
                        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleAction(request._id, "reject")}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                      >
                        Reject
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-lg text-gray-600">
          No pending withdrawals requests.
        </p>
      )}
    </div>
  );
};

export default ManageWithdrawals;
