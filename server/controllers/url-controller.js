import { nanoid } from "nanoid";
import validator from "validator";
import { URL } from "../models/url-model.js";

export const createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({ message: "URL is required" });
    }

    // validate final URL
    if (!validator.isURL(originalUrl)) {
      return res.status(400).json({
        success: false,
        message: "Invalid URL format",
      });
    }

    const shortCode = nanoid(6);

    const newUrl = await URL.create({
      originalUrl,
      shortCode,
      createdBy: req.user?._id,
    });

    return res.status(201).json({
      success: true,
      message: "URL created successfully",
      shortUrl: `http://localhost:5000/u/${shortCode}`,
      data: newUrl,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Failed to shorten URL",
    });
  }
};

export const redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const url = await URL.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({
        message: "Short URL not found",
      });
    }

    url.clicks += 1;
    await url.save();

    console.log("Redirecting to:", url.originalUrl);

    return res.redirect(url.originalUrl);
  } catch (error) {
    console.log("Redirect error:", error);
    return res.status(500).json({
      success: false,
      message: "Redirect failed",
    });
  }
};

export const getUserUrls = async (req, res) => {
  try {
    const urls = await URL.find({ createdBy: req.user._id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      urls,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch URL history",
    });
  }
};
