import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl } from "../contex/AppContex";

const Products = () => {
  const [products, setProducts] = useState([]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/products/list");
      console.log(response.data);
      setProducts(response.data.products);
      console.log(typeof products);
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleDelete = async (productId) => {
    try {
      const response = await axios.post(
        backendUrl + "/api/products/remove",
        { id: productId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
          },
        }
      );
      console.log(productId);

      if (response.status === 200) {
        setProducts((prev) => prev.filter((item) => item._id !== productId));
        alert(response.data.message);
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  return (
    <>
      <p className="mb-3 pl-2 text-lg font-bold">Product List</p>

      <div className="flex flex-col gap-2">
        {/* List Table */}
        <div className="grid gap-1.5 md:grid grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr]  items-center py-1 px-2  bg-gray-100 text-sm ">
          <b>Image</b>
          <b>Name</b>
          <b>Price</b>
          <b>Daily Income</b>
          <b>Total income</b>
          <b>Action</b>
        </div>

        {/* ------table list------- */}
        {products.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center  md:grid md:grid-cols-[1fr_1fr_1fr_1fr_1fr_1fr]  grid-cols-[1fr_1fr_1frr_1fr_1fr_1fr] items-center gap-2 py-2 px-2 border border-gray-200 rounded-md text-sm"
          >
            <img className="md:w-12 w-8" src={item.image} />
            <p>{item.name}</p>
            <p>{item.price}</p>
            <p>{item.daily_income}</p>
            <p>{item.total_income}</p>
            <div>
              <button
                onClick={() => handleDelete(item._id)}
                className="bg-red-700 rounded-lg text-white py-2 px-3"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Products;
