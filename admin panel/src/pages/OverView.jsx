import React, { useContext, useEffect, useState } from "react";
import { FiBriefcase } from "react-icons/fi";
import { LuUserRound } from "react-icons/lu";
import { BsCash } from "react-icons/bs";
import { SlCalender } from "react-icons/sl";
import { AppContext } from "../contex/AppContex";
import axios from "axios";
import { backendUrl } from "../contex/AppContex";
import io from "socket.io-client";

const socket = io(backendUrl, {
  transports: ["websocket"],
  withCredentials: true,
});

const OverView = () => {
  const { currency } = useContext(AppContext);
  const [stats, setStats] = useState({});

  const fetchStat = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/admin/stats", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
        },
      });

      setStats(response.data);
      console.log(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStat();

    socket.on("adminStatsUpdated", fetchStat);

    return () => {
      socket.off("adminStatsUpdated", fetchStat);
    };
    // eslint-disable-next-line
  }, []);

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      <div className="hover:translate-y-1 transition-all ease-in-out bg-white  py-3 shadow-md rounded-lg flex flex-col items-center justify-center">
        <div className="bg-green-200 p-3 rounded-full text-green-500">
          <FiBriefcase />
        </div>
        <p className="text-sm font-semibold">Total Products </p>
        <p className="text-lg font-bold">{stats.totalProducts}</p>
      </div>

      <div className="bg-white shadow-md rounded-lg py-3 hover:translate-y-1 transition-all ease-in-out flex flex-col items-center justify-center">
        <div className="bg-red-200 p-3 rounded-full text-red-500">
          <LuUserRound />
        </div>
        <p className="text-sm font-semibold">Total Users</p>
        <p className="text-lg font-bold">{stats.totalUsers}</p>
      </div>

      <div className="hover:translate-y-1 transition-all ease-in-out bg-white shadow-md rounded-lg  py-3 flex flex-col items-center justify-center">
        <div className="bg-green-200 p-3 rounded-full text-green-500 ">
          <BsCash />
        </div>
        <p className="text-sm font-semibold">Total Product Price</p>
        <p className="text-lg font-bold">
          {currency} {stats.totalPrice}
        </p>
      </div>

      {/* withdrawal part */}
      <div className="hover:translate-y-1 transition-all ease-in-out bg-white shadow-md  rounded-lg  py-3 flex flex-col items-center justify-center">
        <div className="bg-red-200 p-3 rounded-full text-red-500">
          <SlCalender />
        </div>
        <p className="text-sm font-semibold">Pending Withdrawal</p>
        <p className="text-lg font-bold">{stats.pendingWithdrawalCount}</p>
      </div>
      <div className="hover:translate-y-1 transition-all ease-in-out bg-white shadow-md rounded-lg py-3 flex flex-col items-center justify-center  ">
        <div className="bg-green-200 p-3 rounded-full text-green-500 ">
          <BsCash />
        </div>
        <p className="text-sm font-semibold">Pending Withdrawal </p>
        <p className="text-lg font-bold">
          {currency} {stats.pendingWithdrawalAmount}
        </p>
      </div>
      <div className="hover:translate-y-1 transition-all ease-in-out bg-white shadow-md rounded-lg py-3 flex flex-col items-center justify-center  ">
        <div className="bg-red-200 p-3 rounded-full text-red-500">
          <SlCalender />
        </div>
        <p className="text-sm font-semibold">Approved Withdrawal </p>
        <p className="text-lg font-bold">{stats.approvedWithdrawalCount}</p>
      </div>

      <div className="hover:translate-y-1 transition-all ease-in-out bg-white shadow-md rounded-lg py-3 flex flex-col items-center justify-center  ">
        <div className="bg-green-200 p-3 rounded-full text-green-500 ">
          <BsCash />
        </div>
        <p className="text-sm font-semibold">Approved Withdrawal</p>
        <p className="text-lg font-bold">
          {currency} {stats.approvedWithdrawalAmount}
        </p>
      </div>

      {/* deposit part */}
      <div className="hover:translate-y-1 transition-all ease-in-out bg-white shadow-md  rounded-lg  py-3 flex flex-col items-center justify-center">
        <div className="bg-red-200 p-3 rounded-full text-red-500">
          <SlCalender />
        </div>
        <p className="text-sm font-semibold">Pending Deposit</p>
        <p className="text-lg font-bold">{stats.pendingDepositCount}</p>
      </div>
      <div className="hover:translate-y-1 transition-all ease-in-out bg-white shadow-md rounded-lg py-3 flex flex-col items-center justify-center  ">
        <div className="bg-green-200 p-3 rounded-full text-green-500 ">
          <BsCash />
        </div>
        <p className="text-sm font-semibold">Pending Deposit </p>
        <p className="text-lg font-bold">
          {currency} {stats.pendingDepositAmount}
        </p>
      </div>
      <div className="hover:translate-y-1 transition-all ease-in-out bg-white shadow-md rounded-lg py-3 flex flex-col items-center justify-center  ">
        <div className="bg-red-200 p-3 rounded-full text-red-500">
          <SlCalender />
        </div>
        <p className="text-sm font-semibold">Approved Deposit </p>
        <p className="text-lg font-bold">{stats.approvedDepositCount}</p>
      </div>

      <div className="hover:translate-y-1 transition-all ease-in-out bg-white shadow-md rounded-lg py-3 flex flex-col items-center justify-center  ">
        <div className="bg-green-200 p-3 rounded-full text-green-500 ">
          <BsCash />
        </div>
        <p className="text-sm font-semibold">Approved Deposit</p>
        <p className="text-lg font-bold">
          {currency} {stats.approvedDepositAmount}
        </p>
      </div>
    </div>
  );
};

export default OverView;
