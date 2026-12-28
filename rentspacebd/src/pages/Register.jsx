import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import axiosInstance from "../api/axiosInstance";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axiosInstance.post("/auth/register", {
        fullName,
        name: fullName,
        email,
        password,
      });
      const payload = res.data?.data || res.data;

      if (payload?.token && payload?.user) {
        loginUser(payload.user, payload.token);
        navigate("/");
      } else {
        navigate("/auth/login");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister} className="space-y-4">
      <h2 className="text-2xl font-bold text-center text-gray-800">Create Account</h2>
      {error && (
        <p className="bg-red-50 text-red-600 text-sm p-2.5 rounded-lg text-center">
          {error}
        </p>
      )}
      <Input
        label="Full Name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        placeholder="Jannat Akter"
        required
      />
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@example.com"
        required
      />
      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="••••••••"
        required
      />
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Creating..." : "Create Account"}
      </Button>
      <p className="text-sm text-center text-gray-600">
        Already have an account?{" "}
        <Link to="/auth/login" className="text-blue-600 font-semibold hover:underline">
          Login
        </Link>
      </p>
    </form>
  );
};

export default Register;
