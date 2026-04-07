import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../store/auth";
import { useForm } from "react-hook-form";

const Contact = () => {
  const { user } = useAuth();
  const [messageStatus, setMessageStatus] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      username: "",
      email: "",
      message: "",
    },
  });

  // ✅ auto-fill logged in user data
  useEffect(() => {
    if (user) {
      setValue("username", user.username || "");
      setValue("email", user.email || "");
    }
  }, [user, setValue]);

  const onSubmit = async (data) => {
    setMessageStatus("");

    try {
      const res = await axios.post("/api/form/contact", data);

      setMessageStatus(res.data.message || "Message sent successfully!");

      // keep autofill values after reset
      reset({
        username: user?.username || "",
        email: user?.email || "",
        message: "",
      });
    } catch (error) {
      setMessageStatus(error.response?.data?.message || "Message not sent");
    }
  };

  return (
    <section className="min-h-[calc(100vh-px)] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-sky-500/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>

      <main className="w-full max-w-3xl px-4 py-8">
        <div className="flex flex-col md:flex-row items-stretch">
          {/* Contact Info Side */}
          <div className="flex-1 bg-linear-to-br from-indigo-900/40 to-purple-900/40 border border-white/10 rounded-l-2xl p-8 backdrop-blur-xl flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">
                Get in Touch
              </h2>
              <p className="text-neutral-300 text-sm leading-relaxed mb-8">
                Have questions about authentication, authorization, or our
                implementation? We're here to help you secure your applications.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-neutral-300">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5 text-indigo-400"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                    />
                  </svg>
                </div>
                <span className="text-sm">support@authhub.com</span>
              </div>

              <div className="flex items-center gap-3 text-neutral-300">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5 text-indigo-400"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <span className="text-sm">123 Security Blvd, Cyber City</span>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="flex-[1.5] bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-r-2xl shadow-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-6">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="space-y-2">
                <label
                  className="text-sm font-medium text-neutral-300 ml-1"
                  htmlFor="username"
                >
                  Name
                </label>
                <input
                  className="w-full px-4 py-3 rounded-lg bg-neutral-950/50 border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  type="text"
                  id="username"
                  placeholder="Enter your name"
                  autoComplete="off"
                  {...register("username", {
                    required: "Username is required",
                  })}
                />
                {errors.username && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm font-medium text-neutral-300 ml-1"
                  htmlFor="email"
                >
                  Email Address
                </label>
                <input
                  className="w-full px-4 py-3 rounded-lg bg-neutral-950/50 border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                  type="email"
                  id="email"
                  placeholder="Enter your email address"
                  autoComplete="off"
                  {...register("email", {
                    required: "Email is required",
                  })}
                />
                {errors.email && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm font-medium text-neutral-300 ml-1"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  className="w-full px-4 py-3 rounded-lg bg-neutral-950/50 border border-neutral-800 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all min-h-30 resize-y"
                  id="message"
                  placeholder="How can we help you today?"
                  {...register("message", {
                    required: "Message is required",
                  })}
                />
                {errors.message && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {messageStatus && (
                <p className="text-sm text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded-lg px-4 py-3">
                  {messageStatus}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 mt-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-lg text-white font-medium transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </main>
    </section>
  );
};

export default Contact;
