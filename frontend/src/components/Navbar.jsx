import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <i className="fa-solid fa-laptop-medical text-3xl text-blue-600"></i>
          <Link to="/" className="text-2xl font-bold text-gray-900">FixTech</Link>
        </div>

        <div className="flex items-center gap-8">
          <Link to="/" className="hover:text-blue-600 font-medium">Home</Link>
          <Link to="/my-orders" className="hover:text-blue-600 font-medium">My Orders</Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm font-medium">Hi, {user.name.split(' ')[0]}</span>
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="px-6 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => document.getElementById('authModal').classList.remove('hidden')}
              className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
            >
              Login / Register
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}