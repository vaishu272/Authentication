import { useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";
import { useAuth } from "../store/auth";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoggedIn, LogoutUser, user } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  const handleClick = () => navigate("/");

  const linkClass = ({ isActive }) =>
    `block text-sm font-medium transition-colors duration-300 hover:text-indigo-400 ${
      isActive ? "text-indigo-400" : "text-neutral-300"
    }`;

  const navLinks = (
    <>
      <NavLink to="/" className={linkClass} onClick={() => setMenuOpen(false)}>
        Home
      </NavLink>
      <NavLink
        to="/about"
        className={linkClass}
        onClick={() => setMenuOpen(false)}
      >
        About
      </NavLink>
      <NavLink
        to="/service"
        className={linkClass}
        onClick={() => setMenuOpen(false)}
      >
        Services
      </NavLink>
      <NavLink
        to="/shortener"
        className={linkClass}
        onClick={() => setMenuOpen(false)}
      >
        Shortener
      </NavLink>
      <NavLink
        to="/gallery"
        className={linkClass}
        onClick={() => setMenuOpen(false)}
      >
        Gallery
      </NavLink>
      <NavLink
        to="/contact"
        className={linkClass}
        onClick={() => setMenuOpen(false)}
      >
        Contact
      </NavLink>
    </>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-neutral-950/80 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={handleClick}
        >
          {logo ? (
            <img
              src={logo}
              alt="logo"
              className="w-8 h-8 group-hover:rotate-360 transition-transform duration-300"
            />
          ) : (
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center font-bold text-white">
              A
            </div>
          )}
          <span className="text-lg md:text-xl font-bold tracking-tight text-white">
            AuthHub
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">{navLinks}</nav>

        {/* Desktop auth */}
        {!isAuthPage && (
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <NavLink
                  to="/profile"
                  className="text-sm font-medium text-indigo-400 hover:text-indigo-300 cursor-pointer"
                >
                  Hi, {user?.username || "User"}
                </NavLink>
                <button
                  onClick={async () => {
                    await LogoutUser();
                    navigate("/login");
                  }}
                  className="text-sm font-medium px-5 py-2 rounded-full cursor-pointer bg-red-500/10 text-red-400 hover:bg-red-500/20 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="text-sm text-neutral-300 hover:text-white cursor-pointer"
                >
                  Log in
                </NavLink>
                <NavLink
                  to="/register"
                  className="text-sm px-5 py-2 rounded-full bg-indigo-600 text-white cursor-pointer"
                >
                  Sign up
                </NavLink>
              </>
            )}
          </div>
        )}

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-neutral-950 px-4 py-4 space-y-4">
          <div className="flex flex-col gap-4">{navLinks}</div>

          {!isAuthPage && (
            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              {isLoggedIn ? (
                <>
                  <NavLink
                    to="/profile"
                    className="text-sm font-medium cursor-pointer text-indigo-400 hover:text-indigo-300"
                  >
                    Hi, {user?.username || "User"}
                  </NavLink>
                  <button
                    onClick={async () => {
                      await LogoutUser();
                      navigate("/login");
                      setMenuOpen(false);
                    }}
                    className="text-sm px-4 py-2 rounded-lg cursor-pointer bg-red-500/10 text-red-400 text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink to="/login" onClick={() => setMenuOpen(false)}>
                    Log in
                  </NavLink>
                  <NavLink to="/register" onClick={() => setMenuOpen(false)}>
                    Sign up
                  </NavLink>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
