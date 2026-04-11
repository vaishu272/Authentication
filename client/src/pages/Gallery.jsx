import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../store/auth";

const Gallery = () => {
  const [files, setFiles] = useState([]);
  const [preview, setPreview] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [message, setMessage] = useState("");
  const [progress, setProgress] = useState(0);

  const { accessToken, isLoading } = useAuth();

  const fetchGalleryImages = async () => {
    try {
      const res = await axios.get("/api/auth/gallery", {
        withCredentials: true,
      });

      setUploadedImages(res.data.galleryImages || []);
    } catch (error) {
      console.log(
        error.response?.data?.message || "Failed to fetch gallery images",
      );
    }
  };

  // ✅ Fetch already uploaded images from DB
  useEffect(() => {
    if (!isLoading && accessToken) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchGalleryImages();
    }
  }, [isLoading, accessToken]);

  const handleChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles(selectedFiles);

    const previews = selectedFiles.map((file) => ({
      url: URL.createObjectURL(file),
      type: file.type,
    }));

    setPreview(previews);
  };

  const handleUpload = async () => {
    if (!files.length) {
      setMessage("Please select files first");
      return;
    }

    const data = new FormData();

    files.forEach((file) => {
      data.append("galleryImages", file);
    });

    try {
      const res = await axios.post("/api/auth/upload", data, {
        withCredentials: true,
        onUploadProgress: (progressEvent) => {
          const rawPercent = (progressEvent.loaded * 90) / progressEvent.total;

          const steppedPercent = Math.ceil(rawPercent / 10) * 10;

          setProgress(Math.min(steppedPercent, 90));
        },
      });

      setMessage(res.data.message);
      setProgress(100);

      // ✅ refresh uploaded images after upload
      await fetchGalleryImages();

      setFiles([]);
      setPreview([]);

      setTimeout(() => {
        setMessage("");
        setProgress(0);
      }, 1000);
    } catch (error) {
      setMessage(error.response?.data?.message || "Upload failed");
      setProgress(0);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {/* Left Card - Upload */}
        <div className="bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-8">
          <h1 className="text-4xl font-bold mb-2">Gallery Upload</h1>
          <p className="text-neutral-400 mb-6">
            Upload multiple images for blogs, posts, or media.
          </p>
          {/* Upload Box */}{" "}
          <label className="border-2 border-dashed border-indigo-500/40 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 transition">
            {" "}
            <span className="text-lg font-medium text-indigo-300">
              {" "}
              Click to select multiple files{" "}
            </span>{" "}
            <span className="text-sm text-neutral-400 mt-2">
              {" "}
              JPG, PNG, WEBP, videos supported{" "}
            </span>{" "}
            <input
              type="file"
              multiple
              accept="image/*,video/*"
              onChange={handleChange}
              className="hidden"
            />{" "}
          </label>
          {/* Preview */}
          {preview.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              {preview.map((file, index) =>
                file.type.startsWith("video") ? (
                  <video
                    key={index}
                    src={file.url}
                    controls
                    className="w-full h-28 rounded-xl object-cover"
                  />
                ) : (
                  <img
                    key={index}
                    src={file.url}
                    alt="preview"
                    className="w-full h-28 rounded-xl object-cover"
                  />
                ),
              )}
            </div>
          )}
          {/* Progress */}
          {progress > 0 && (
            <div className="mt-6">
              <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-indigo-300 mt-2">
                Uploading... {progress}%
              </p>
            </div>
          )}
          <button
            onClick={handleUpload}
            className="w-full mt-6 py-3 rounded-xl bg-linear-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition"
          >
            Upload Files
          </button>
          {message && <p className="mt-4 text-sm text-green-400">{message}</p>}
        </div>

        {/* Right Card - History */}
        <div className="bg-white/5 border border-white/10 rounded-3xl shadow-2xl p-8">
          <h2 className="text-4xl font-bold mb-4">Uploaded Images or Videos</h2>

          {uploadedImages.length === 0 ? (
            <p className="text-neutral-400">
              No uploaded images or videos yet.
            </p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {uploadedImages.map((file, index) =>
                file.match(/\.(mp4|webm|mov|avi)$/i) ? (
                  <video
                    key={index}
                    src={file}
                    controls
                    className="w-full h-32 rounded-xl object-cover border border-white/10"
                  />
                ) : (
                  <img
                    key={index}
                    src={file}
                    alt="uploaded"
                    className="w-full h-32 rounded-xl object-cover border border-white/10"
                  />
                ),
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
