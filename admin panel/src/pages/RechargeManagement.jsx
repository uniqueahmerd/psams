import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { backendUrl } from "../contex/AppContex";
import { io } from "socket.io-client";
import { AppContext } from "../contex/AppContex";

const RechargeManagement = () => {
  const [depositRequests, setDepositRequests] = useState([]);
  const { currency } = useContext(AppContext);

  useEffect(() => {
    const socket = io(backendUrl);

    // Listen for new deposit requests
    socket.on("newDepositRequest", (data) => {
      console.log("New deposit request received:", data);
      setDepositRequests((prevRequests) => [...prevRequests, data]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    const fetchDepositRequests = async () => {
      try {
        const response = await axios.get(
          `${backendUrl}/api/admin/deposits/pending`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
            },
          }
        );

        if (response.data.success) {
          setDepositRequests(response.data.depositRequests);
        } else {
          console.error(
            "Failed to fetch deposit requests:",
            response.data.message
          );
        }
      } catch (error) {
        console.error("Error fetching deposit requests:", error);
      }
    };

    fetchDepositRequests();
  }, []);

  const handleAction = async (id, action) => {
    if (!id) {
      console.error("Invalid deposit request ID:", id);
      return;
    }
    try {
      const response = await axios.post(
        `${backendUrl}/api/admin/deposit/${action}/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );

      alert(response.data.message);
      setDepositRequests((prev) =>
        prev.filter((request) => request._id !== id)
      );
    } catch (error) {
      console.error(`Error ${action} deposit request:`, error);
    }
  };

  return (
    <div className="p-5">
      <p className="mb-5 text-2xl font-bold text-gray-800">
        Recharge Management
      </p>
      {depositRequests.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left">
                  S/N
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Name
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Amount
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Transaction Details
                </th>
                <th className="border border-gray-300 px-4 py-2 text-left">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {depositRequests.map((request, index) => (
                <tr key={request._id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-2">
                    {index + 1}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {request.accountName}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {currency} {request.amount}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {request.transactionDetails}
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
        <p className="text-lg text-gray-600">No pending deposit requests.</p>
      )}
    </div>
  );
};

export default RechargeManagement;
