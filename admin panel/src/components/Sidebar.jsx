import { NavLink } from "react-router-dom";
import { assets } from "../assets/index";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { MdProductionQuantityLimits } from "react-icons/md";
import { LuUsersRound } from "react-icons/lu";
import { GrTransaction } from "react-icons/gr";
import { PiHandWithdrawBold } from "react-icons/pi";
import { PiHandDeposit } from "react-icons/pi";
const Sidebar = () => {
  return (
    <div className="w-[20%] min-h-screen border-r border-gray-200 ">
      <div className="flex-col flex gap-4 text-[15px]">
        <NavLink
          className="flex border border-gray-300 border-r-0 px-3 py-2 rounded-lg items-center gap-3 "
          to="/"
        >
          <MdOutlineDashboardCustomize className="w-6 h-6" />
          <p className="hidden md:block">Overview</p>
        </NavLink>
        <NavLink
          className="flex border border-gray-300 border-r-0 px-3 py-2 rounded-lg items-center gap-3 "
          to="/product"
        >
          <MdProductionQuantityLimits className="w-6 h-6" />
          <p className="hidden md:block">Product</p>
        </NavLink>
        <NavLink
          className="flex border border-gray-300 border-r-0 px-3 py-2 rounded-lg items-center gap-3 "
          to="/customers"
        >
          <LuUsersRound className="w-6 h-6" />
          <p className="hidden md:block">Customers</p>
        </NavLink>
        <NavLink
          className="flex border border-gray-300 border-r-0 px-3 py-2 rounded-lg items-center gap-3 "
          to="/rechargeManagement"
        >
          <PiHandDeposit className="w-6 h-6" />
          <p className="hidden md:block">Recharge Management</p>
        </NavLink>
        <NavLink
          className="flex border border-gray-300 border-r-0 px-3 py-2 rounded-lg items-center gap-3 "
          to="/withdrawalManagement"
        >
          <PiHandWithdrawBold className="w-6 h-6" />
          <p className="hidden md:block">Withdraw Management</p>
        </NavLink>
        <NavLink
          className="flex border border-gray-300 border-r-0 px-3 py-2 rounded-lg items-center gap-3 "
          to="/addProducts"
        >
          <img className="w-7 h-7" src={assets.add_icon} alt="" />
          <p className="hidden md:block">Add Product</p>
        </NavLink>
        <NavLink
          className="flex border border-gray-300 border-r-0 px-3 py-2 rounded-lg items-center gap-3 "
          to="/transactions"
        >
          <GrTransaction className="w-6 h-6" />
          <p className="hidden md:block">Transactions</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
