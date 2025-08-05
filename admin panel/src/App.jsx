// import Dashboard from "./pages/Dashboard";
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Customers from "./pages/Customers";
import Products from "./pages/Products";
import RechargeManagement from "./pages/RechargeManagement";
import WithdrawalManagement from "./pages/WithdrawalManagement";
import Sidebar from "./components/Sidebar";
import OverView from "./pages/OverView";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import AddProduct from "./pages/AddProduct";
import Transactions from "./pages/Transactions";
import { useState, useEffect } from "react";

const App = () => {
  const [token, setToken] = useState(
    localStorage.getItem("token") ? localStorage.getItem("token") : ""
  );

  useEffect(() => {
    localStorage.setItem("token", token);
  }, [token]);

  return (
    <div className="bg-gray-50">
      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <>
          <Navbar setToken={setToken} />
          <hr className="text-gray-200" />
          <div className="flex w-full">
            <Sidebar />
            <div className="w-full my-5 ml-3  text-gray-600 text-base">
              <Routes>
                <Route path="/" element={<OverView token={token} />} />
                <Route
                  path="/customers"
                  element={<Customers token={token} />}
                />
                <Route path="/product" element={<Products token={token} />} />
                <Route
                  path="/rechargeManagement"
                  element={<RechargeManagement token={token} />}
                />
                <Route
                  path="/withdrawalManagement"
                  element={<WithdrawalManagement token={token} />}
                />
                <Route
                  path="/addProducts"
                  element={<AddProduct token={token} />}
                />

                <Route
                  path="/transactions"
                  element={<Transactions token={token} />}
                />

                {/* Redirect all unknown routes to OverView */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default App;

{
  /* <Routes>
  <Route to="/" element={<Dashboard />} />
  <Route to="/Customers" element={<Customers />} />
  <Route to="/Products" element={<Products />} />
  <Route to="/ManageRecharge" element={<RechargeManagement />} />
  <Route to="/ManageWithdrawal" element={<WithdrawalManagement />} />
</Routes> */
}
