import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../store/auth";

const UrlShortener = () => {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState("");

  const { accessToken, isLoading } = useAuth();

  const fetchHistory = async () => {
    try {
      const res = await axios.get("/api/url/my-urls", {
        withCredentials: true,
      });
      setHistory(res.data.urls || []);
    } catch (err) {
      console.error("History fetch error", err);
    }
  };

  useEffect(() => {
    if (!isLoading && accessToken) {
      fetchHistory();
    }
  }, [isLoading, accessToken]);

  const handleShorten = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setShortUrl("");

    try {
      const res = await axios.post(
        "/api/url/shorten",
        { originalUrl },
        { withCredentials: true },
      );

      setShortUrl(res.data.shortUrl);
      setOriginalUrl("");
      fetchHistory();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to generate short URL");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (url) => {
    await navigator.clipboard.writeText(url);
    setCopied("Short URL copied!");

    setTimeout(() => {
      setCopied("");
    }, 2000);
  };

  return (
    <section className="min-h-screen bg-neutral-950 text-white px-6 py-10">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
          <h1 className="text-3xl font-bold mb-2">URL Shortener</h1>
          <p className="text-neutral-400 mb-6">
            Paste any long URL and convert it into a short shareable link.
          </p>

          <form onSubmit={handleShorten} className="space-y-4">
            <input
              type="url"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
              required
              className="w-full px-4 py-3 rounded-2xl bg-neutral-900 border border-white/10 outline-none focus:border-indigo-500"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 transition"
            >
              {loading ? "Generating..." : "Generate Short URL"}
            </button>
          </form>

          {error && (
            <p className="mt-4 text-red-400 text-sm font-medium">{error}</p>
          )}

          {shortUrl && (
            <div className="mt-6 p-4 bg-neutral-900 rounded-2xl border border-white/10">
              <p className="text-sm text-neutral-400 mb-2">Generated Link</p>
              <div className="flex gap-3">
                <input
                  value={shortUrl}
                  readOnly
                  className="flex-1 px-3 py-2 rounded-xl bg-black border border-white/10"
                />
                <button
                  onClick={() => handleCopy(shortUrl)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500"
                >
                  Copy
                </button>
              </div>
            </div>
          )}
        </div>

        {/* URL History */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
          <h2 className="text-2xl font-bold mb-6">My URL History</h2>

          <div className="space-y-4 max-h-125 overflow-y-auto">
            {history.length > 0 ? (
              history.map((item) => (
                <div
                  key={item._id}
                  className="p-4 rounded-2xl bg-neutral-900 border border-white/10"
                >
                  <p className="text-sm text-neutral-400 truncate">
                    {item.originalUrl}
                  </p>
                  <div className="flex items-center justify-between mt-2 gap-3">
                    <a
                      href={`http://localhost:5000/u/${item.shortCode}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-400 underline truncate"
                    >
                      {`http://localhost:5000/u/${item.shortCode}`}
                    </a>
                    <button
                      onClick={() =>
                        handleCopy(`http://localhost:5000/u/${item.shortCode}`)
                      }
                      className="px-3 py-1 text-sm rounded-lg bg-indigo-600"
                    >
                      Copy
                    </button>
                  </div>
                  <p className="text-xs text-neutral-500 mt-2">
                    Clicks: {item.clicks}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-neutral-400">No shortened URLs yet.</p>
            )}
          </div>
          {copied && (
            <p className="mt-3 text-green-400 text-sm font-medium">{copied}</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default UrlShortener;
