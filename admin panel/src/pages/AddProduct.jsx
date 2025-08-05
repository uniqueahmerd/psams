/* eslint-disable no-undef */
import { useState } from "react";
import { assets } from "../assets/index";
import axios from "axios";
import { backendUrl } from "../contex/AppContex";
const AddProduct = ({ token }) => {
  const [image, setImage] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [daily_income, setDaily_income] = useState("");
  const [total_income, setTotal_income] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState();

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("daily_income", daily_income);
      formData.append("total_income", total_income);
      formData.append("image", image);

      const response = await axios.post(
        backendUrl + "/api/products/add",
        formData,
        { headers: { token } }
      );
      setLoading(false);
      setDaily_income("");
      setImage("");
      setName("");
      setTotal_income("");
      setPrice("");
      setMessage(response.data.message);
      setStatus(response.success);
      console.log(response);
    } catch (error) {
      console.log(error);
      setMessage(error.message);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Add New Product</h2>
      <form className="space-y-4" onSubmit={onSubmitHandler}>
        <p className="font-semibold text-xl">Upload Image</p>
        <div>
          <label htmlFor="image">
            <img
              src={image ? URL.createObjectURL(image) : assets.upload_area}
              className="w-20 mb-3"
            />
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(event) => setImage(event.target.files[0])}
              id="image"
              // className="w-full border px-4 py-2 outline-none rounded-lg"
              required
            />
          </label>
          <p
            className={`font-semibold ${
              status ? "text-green-700" : "text-red-700"
            }`}
          >
            {message}
          </p>
        </div>

        <input
          type="text"
          name="name"
          placeholder="Product Name"
          className="w-full border px-4 py-2 outline-none rounded-lg"
          required
          onChange={(event) => setName(event.target.value)}
          value={name}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          className="w-full border px-4 py-2 outline-none rounded-lg"
          required
          onChange={(event) => setPrice(event.target.value)}
          value={price}
        />
        <input
          type="number"
          name="dailyincome"
          placeholder="Daily Income"
          className="w-full border px-4 py-2 outline-none rounded-lg"
          required
          onChange={(event) => setDaily_income(event.target.value)}
          value={daily_income}
        />
        <input
          type="number"
          name="totalincome"
          placeholder="Total Income"
          className="w-full border px-4 py-2 outline-none rounded-lg"
          required
          onChange={(event) => setTotal_income(event.target.value)}
          value={total_income}
        />

        <div className="text-center">
          <button
            type="submit"
            className="text-end bg-blue-900 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
            disabled={loading}
          >
            {/* add product */}
            {loading ? "Loading..." : "Add Products"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
