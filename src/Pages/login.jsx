import loginbg from "../Assets/loginbg.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { userdata } from "../Data/initialdata";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }

    const userFound = userdata.users.find(
      (user) =>
        user.username === username.trim() &&
        user.password === password.trim()
    );

    if (userFound) {
      localStorage.setItem("loggedUser", JSON.stringify(userFound));
      navigate("/dashboard");
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center lg:justify-end px-6 lg:px-24"
      style={{ backgroundImage: `url(${loginbg})` }}
    >
      <div className="w-full max-w-md lg:max-w-lg">
        <h1 className="text-white text-5xl lg:text-7xl font-sansita pb-6 text-center lg:text-left">
          Login
        </h1>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 text-white text-xl font-fjord"
        >
          <label className="text-silver">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="rounded-full h-10 w-full text-jet-black px-4"
          />

          <label className="text-silver">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-full h-10 w-full text-jet-black px-4"
          />

          <button
            type="submit"
            className="bg-coral-glow text-white rounded-full w-36 mx-auto lg:mx-0 mt-6 py-1 hover:opacity-90 transition font-semibold"
          >
            Login
          </button>

          {error && (
            <p className="text-coral-glow text-sm text-center lg:text-left">
              {error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;
