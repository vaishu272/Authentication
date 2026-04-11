import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../store/auth";
import { Bounce, toast, ToastContainer } from "react-toastify";

const Profile = () => {
  const { user, userAuthentication } = useAuth();
  const [profileImage, setProfileImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [isUpdating, setIsUpdating] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
  });

  const [message, setMessage] = useState("");

  //  sync user data after refresh
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        email: user.email || "",
        phone: user.phone || "",
      });

      setPreview(user.profileImage || "");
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

    if (isUpdating) return; // prevents double click
    setIsUpdating(true);

    if (!formData.username || !formData.email || !formData.phone) {
      setMessage("All fields are required");
      setIsUpdating(false);
      return;
    }

    try {
      const data = new FormData();

      data.append("username", formData.username);
      data.append("email", formData.email);
      data.append("phone", formData.phone);

      if (profileImage) {
        data.append("profileImage", profileImage);
      }

      const res = await axios.put("/api/auth/profile", data, {
        withCredentials: true,
      });

      await userAuthentication();
      setTimeout(() => {
        toast.success(res.data.message || "Profile updated successfully");

        // IMPORTANT: clear selected image after successful upload
        setProfileImage(null);
      }, 500);
    } catch (error) {
      setMessage(error.response?.data?.message || "Profile update failed");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setProfileImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <>
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-2xl bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl p-8 md:p-10">
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            {preview ? (
              <img
                src={preview}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-indigo-500 shadow-lg"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-linear-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-3xl font-bold shadow-lg">
                {formData.username?.charAt(0).toUpperCase() || "U"}
              </div>
            )}

            <label className="mt-4 cursor-pointer text-sm text-indigo-400 hover:text-indigo-300">
              Change Profile Photo
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>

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
              <label className="block mb-2 text-sm text-neutral-300">
                Email
              </label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="w-full px-4 py-3 rounded-xl bg-neutral-900 border border-white/10 focus:border-indigo-500 outline-none transition"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm text-neutral-300">
                Phone
              </label>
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

            <button
              type="submit"
              disabled={isUpdating}
              className="w-full py-3 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition font-medium shadow-lg disabled:opacity-50"
            >
              {isUpdating ? "Updating..." : "Update Profile"}
            </button>
          </form>
        </div>
      </div>
      <ToastContainer
        position="bottom-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
    </>
  );
};

export default Profile;
