import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../store/auth";

const Profile = () => {
  const { user, userAuthentication } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
  });

  const [message, setMessage] = useState("");

  // ✅ sync user data after refresh
  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        username: user.username || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setMessage("");
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.phone) {
      setMessage("All fields are required");
      return;
    }

    try {
      const res = await axios.put("/api/auth/profile", formData, {
        withCredentials: true,
      });

      await userAuthentication();
      setMessage(res.data.message || "Profile updated successfully");
    } catch (error) {
      setMessage(error.response?.data?.message || "Profile update failed");
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8 md:p-10">
        {/* Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full bg-linear-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-3xl font-bold shadow-lg">
            {formData.username?.charAt(0).toUpperCase() || "U"}
          </div>
          <h1 className="text-3xl font-bold mt-4 text-white">My Profile</h1>
          <p className="text-sm text-neutral-400 mt-1">
            Manage your account information
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleUpdate} className="space-y-5">
          <div>
            <label className="block mb-2 text-sm text-neutral-300">
              Username
            </label>
            <input
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-white/10 focus:border-indigo-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-neutral-300">Email</label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-white/10 focus:border-indigo-500 outline-none transition"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-neutral-300">Phone</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone"
              className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-white/10 focus:border-indigo-500 outline-none transition"
            />
          </div>

          {message && (
            <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/20 px-4 py-3 text-sm text-indigo-300">
              {message}
            </div>
          )}

          <button className="w-full py-3 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition font-medium shadow-lg">
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
