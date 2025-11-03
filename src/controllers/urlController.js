import Url from "../models/Url.js";
import { nanoid } from "nanoid";

export const shortenUrl = async (req, res) => {
  try {
    const { originalUrl, customCode } = req.body;
    if (!originalUrl) return res.status(400).json({ message: "originalUrl is required" });

    // optional custom code
    let shortId = customCode && String(customCode).trim() !== "" ? String(customCode).trim() : nanoid(6);

    // ensure uniqueness
    const exists = await Url.findOne({ shortId });
    if (exists) return res.status(409).json({ message: "shortId already in use" });

    const owner = req.user ? req.user.userId : null;
    const url = await Url.create({ originalUrl, shortId, owner });
    const shortUrl = `${process.env.BASE_URL || "http://localhost:5000"}/${shortId}`;
    res.status(201).json({ shortUrl, shortId, originalUrl });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const redirectUrl = async (req, res) => {
  try {
    const { shortId } = req.params;
    const url = await Url.findOne({ shortId });
    if (!url) return res.status(404).json({ message: "URL not found" });

    // record click with simple timestamp push
    url.clicks = (url.clicks || 0) + 1;
    url.clickHistory = url.clickHistory || [];
    url.clickHistory.push({ at: new Date() });
    await url.save();
    return res.redirect(url.originalUrl);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getStats = async (req, res) => {
  try {
    const { shortId } = req.params;
    const url = await Url.findOne({ shortId }).select("-__v -_id");
    if (!url) return res.status(404).json({ message: "URL not found" });
    res.json(url);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const getUserUrls = async (req, res) => {
  try {
    const owner = req.user.userId;
    const urls = await Url.find({ owner }).select("-__v");
    res.json(urls);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
