import { createContext, useState } from "react";
import axios from "axios";
import { useEffect } from "react";

export const AppContext = createContext();
export const backendUrl = import.meta.env.VITE_BACKEND_URL;
const AppContextProvider = (props) => {
  const currency = "ETB";
  const totalAmount = 50000;
  const totalIntrest = 36000;
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(backendUrl + "/api/products/list");
        setProducts(response.data.products);
        console.log("Products fetched:", response.data.products);
      } catch (error) {
        console.log("Error fetching products:", error.message);
      }
    };
    fetchProducts();
  }, []);

  const withdrawalHistory = [
    {
      _id: 1,
      customer: " customers 1",
      amount: 400,
      date: "20/05/2025",
      action: "Withdrawal",
    },
    {
      _id: 2,
      customer: " customers 10",
      amount: 1000,
      date: "20/05/2025",
      action: "Withdrawal",
    },
    {
      _id: 3,
      customer: " customers 5",
      amount: 100,
      date: "20/05/2025",
      action: "Withdrawal",
    },
  ];

  const rechargeHistory = [
    {
      _id: 1,
      customer: " customers 1",
      amount: 400,
      date: new Date().toLocaleString(),
      action: "Recharge",
    },
    {
      _id: 2,
      customer: " customers 10",
      amount: 1000,
      date: new Date().toLocaleString(),
      action: "Recharge",
    },
    {
      _id: 3,
      customer: " customers 5",
      amount: 100,
      date: new Date().toLocaleString(),
      action: "Recharge",
    },
  ];

  // const customers = [
  //   {
  //     sn: 1,
  //     name: "customer 1",
  //     level: "level 1",
  //     number: 234567890,
  //   },
  //   {
  //     sn: 2,
  //     name: "customer 3",
  //     level: "level 3",
  //     number: 234567890,
  //   },
  //   {
  //     sn: 3,
  //     name: "customer 3",
  //     level: "level 1",
  //     number: 234567890,
  //   },
  //   {
  //     sn: 4,
  //     name: "customer 4",
  //     level: "level 3",
  //     number: 234567890,
  //   },
  //   {
  //     sn: 5,
  //     name: "customer 5",
  //     level: "level 3",
  //     number: 23456789,
  //   },
  //   {
  //     sn: 6,
  //     name: "customer 6",
  //     level: "level 2",
  //     number: 234567890,
  //   },
  //   {
  //     sn: 7,
  //     name: "customer 7",
  //     level: "level 1",
  //     number: 234567890,
  //   },
  //   {
  //     sn: 8,
  //     name: "customer 8",
  //     level: "level 3",
  //     number: 234567890,
  //   },
  //   {
  //     sn: 9,
  //     name: "customer 9",
  //     level: "level 1",
  //     number: 234567890,
  //   },
  //   {
  //     sn: 10,
  //     name: "customer 10",
  //     level: "level 2",
  //     number: 234567890,
  //   },
  // ];

  // const product = [
  //   {
  //     _id: 1,
  //     name: "VIP 1",
  //     price: 300,
  //     image: [assets.product_1],
  //     daily_income: "40",
  //     total_income: "2,400",
  //   },
  //   {
  //     _id: 2,
  //     name: "VIP 2",
  //     price: 500,
  //     image: [assets.product_2],
  //     daily_income: "68",
  //     total_income: " 4,080",
  //   },
  //   {
  //     _id: 3,
  //     name: "VIP 3",
  //     price: 1000,
  //     image: [assets.product_3],
  //     daily_income: "140",
  //     total_income: "8,400",
  //   },
  //   {
  //     _id: 4,
  //     name: "VIP 4",
  //     price: 2000,
  //     image: [assets.product_4],
  //     daily_income: "294",
  //     total_income: "17,640",
  //   },
  //   {
  //     _id: 5,
  //     name: "VIP 5",
  //     price: 5000,
  //     image: [assets.product_5],
  //     daily_income: "770",
  //     total_income: "46,200",
  //   },
  //   {
  //     _id: 6,
  //     name: "VIP 6",
  //     price: 8000,
  //     image: [assets.product_6],
  //     daily_income: "1,290",
  //     total_income: "77,400",
  //   },
  //   {
  //     _id: 7,
  //     name: "VIP 7",
  //     price: 12000,
  //     image: [assets.product_7],
  //     daily_income: "2,060",
  //     total_income: "123,600",
  //   },
  //   {
  //     _id: 8,
  //     name: "VIP 8",
  //     price: 30000,
  //     image: [assets.product_8],
  //     daily_income: "5,760",
  //     total_income: "345,600",
  //   },
  // ];

  const value = {
    products,
    withdrawalHistory,
    rechargeHistory,
    currency,
    totalAmount,
    totalIntrest,
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};

export default AppContextProvider;
