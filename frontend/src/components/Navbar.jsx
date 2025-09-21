import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="bg-gray-800 text-white px-4 py-2 flex justify-between">
      <div className="flex gap-4">
        <Link to="/">Dashboard</Link>
        {isAuthenticated && (
          <>
            <Link to="/simulation">Simulation</Link>
            <Link to="/drivers">Drivers</Link>
            <Link to="/routes">Routes</Link>
            <Link to="/orders">Orders</Link>
          </>
        )}
      </div>
      <div>
        {isAuthenticated ? (
          <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">
            Logout
          </button>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
}
