import { Outlet, Link } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">
      <Link to="/" className="text-2xl font-bold text-blue-600 mb-6">
        RentSpace BD
      </Link>
      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
