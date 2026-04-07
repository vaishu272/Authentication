const About = () => {
  return (
    <section className="min-h-[calc(100vh-80px)] overflow-hidden relative pb-20 pt-16">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-indigo-500/20 rounded-full blur-[100px] -z-10 mix-blend-screen animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] -z-10 mix-blend-screen"></div>

      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
            About{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-purple-500">
              AuthHub
            </span>
          </h2>
          <p className="text-lg text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            We are dedicated to building a secure, scalable, and
            developer-friendly authentication framework. Our mission is to
            simplify identity management so you can focus on building great
            products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-indigo-500/30 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-4">
                Our Mission
              </h3>
              <p className="text-neutral-400 leading-relaxed">
                Security shouldn't be an afterthought. We provide out-of-the-box
                infrastructure for robust authentication, empowering developers
                to integrate best-in-class security without needing a PhD in
                cryptography.
              </p>
            </div>

            <div className="bg-neutral-900/60 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:border-purple-500/30 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-4">
                Why Standards Matter
              </h3>
              <p className="text-neutral-400 leading-relaxed">
                By adhering to industry standards like OAuth 2.0, OpenID
                Connect, and utilizing secure JWT session management, we ensure
                that your users' identities and sensitive information remain
                impenetrable against modern threats.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-tr from-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl -z-10"></div>
            <div className="bg-neutral-950 border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl"></div>

              <h4 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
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
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Core Features
              </h4>

              <ul className="space-y-4">
                {[
                  "End-to-end Password Hashing",
                  "Stateless JWT Authentication",
                  "Role-based Access Control (RBAC)",
                  "Brute Force Protection",
                  "Cross-Site Scripting (XSS) Prevention",
                ].map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-3 text-neutral-300"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
