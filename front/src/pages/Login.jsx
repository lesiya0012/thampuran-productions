import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Joi from "joi";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({}); // ✅ define errors state
  const navigate = useNavigate();

  // Joi schema
  const loginSchema = Joi.object({
    email: Joi.string().email({ tlds: { allow: false } }).required().messages({
      "string.empty": "Email is required",
      "string.email": "Invalid email format",
    }),
    password: Joi.string().min(6).required().messages({
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6 characters",
    }),
  });

  const handleLogin = async (e) => {
    e.preventDefault();

    // Joi validation
    const { error } = loginSchema.validate({ email, password }, { abortEarly: false });
    if (error) {
      const formattedErrors = {};
      error.details.forEach((detail) => {
        formattedErrors[detail.path[0]] = detail.message;
      });
      setErrors(formattedErrors);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token);
      alert("Login successful!");
      navigate("/main");
    } catch (err) {
      alert("Login failed: " + err.response?.data?.error || err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-700 flex items-center justify-center">
      <form
        autoComplete="off"
        onSubmit={handleLogin}
        className="bg-black border-2 border-yellow-500 text-white p-8 rounded-lg shadow-lg w-full max-w-md"
      >
        <h2 className="text-yellow-500 text-2xl font-bold mb-6 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="off" // ✅ correct value
          className="w-full p-3 mb-2 bg-gray-900 border border-yellow-500 rounded text-white placeholder-gray-400"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password" // ✅ correct value
          className="w-full p-3 mb-2 bg-gray-900 border border-yellow-500 rounded text-white placeholder-gray-400"
        />
        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}

        <button
          type="submit"
          className="w-full bg-yellow-500 text-black font-bold py-2 rounded hover:bg-yellow-400 transition mt-4"
        >
          Login
        </button>

        <p className="text-center mt-4 text-gray-300">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="text-yellow-500 font-bold hover:underline"
          >
            Register
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;