import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-[calc(100vh-80px)] overflow-hidden relative pb-20">
      {/* Background blobs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] -z-10 mix-blend-screen animate-pulse"></div>
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] -z-10 mix-blend-screen"></div>

      <div className="container mx-auto px-6 pt-20">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-block px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-6 backdrop-blur-sm">
            Complete Security Guide for Modern Apps
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-8">
            Master{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500">
              Authentication
            </span>{" "}
            <br className="hidden md:block" /> in Web Apps
          </h1>
          <p className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Learn the foundational concepts of user identity, session
            management, and secure authorization to build robust web
            applications that protect user data.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <NavLink
              to="/register"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-neutral-950 font-semibold hover:bg-neutral-200 transition-colors shadow-lg shadow-white/10"
            >
              Get Started Now
            </NavLink>
            <a
              href="#concepts"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-neutral-900 border border-white/10 text-white font-medium hover:bg-neutral-800 transition-colors"
            >
              Explore Concepts
            </a>
          </div>
        </div>

        <div
          id="concepts"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {/* Card 1 */}
          <div className="bg-neutral-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:border-indigo-500/50 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1-.43-1.563A6 6 0 1121.75 8.25z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              Authentication vs. Authorization
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              <strong>Authentication (AuthN)</strong> verifies <em>who</em> you
              are (e.g., logging in with email and password). <br />
              <br />
              <strong>Authorization (AuthZ)</strong> verifies <em>what</em> you
              can do (e.g., user vs. admin privileges).
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-neutral-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-500/50 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              JSON Web Tokens (JWT)
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              A compact, self-contained way for securely transmitting
              information between parties as a JSON object. This information can
              be verified and trusted because it is digitally signed.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-neutral-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-sm hover:border-sky-500/50 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              Password Hashing
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Never store plain-text passwords! We use algorithms like{" "}
              <strong>Bcrypt</strong> to hash passwords before storing them.
              Even if the database is compromised, passwords remain safe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
