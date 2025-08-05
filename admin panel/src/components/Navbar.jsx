import { Link, NavLink } from "react-router-dom";

const Navbar = ({ setToken }) => {
  return (
    <div className="flex justify-between items-center px-3">
      <div className="py-5 text-3xl  sm:text-3xl font-bold">
        <Link to="/" className="">
          Dashboard
        </Link>
      </div>
      <NavLink to="/login" className="rounded-full">
        <button
          onClick={() => setToken("")}
          className=" bg-blue-900 hover:bg-blue-700 text-white px-5 py-2 sm:py-2 rounded-full "
        >
          Logout
        </button>
      </NavLink>
    </div>
  );
};

export default Navbar;
