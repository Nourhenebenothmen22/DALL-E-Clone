import express from 'express';
import * as dotenv from 'dotenv';
import { v2 as cloudinary } from 'cloudinary';
import Post from '../mongodb/models/post.js';

dotenv.config();

const router = express.Router();

// ✅ Config Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

// 📌 Create Post (Upload + Save)
router.post('/', async (req, res) => {
  try {
    const { name, prompt, photo } = req.body;

    if (!name || !prompt || !photo) {
      return res.status(400).json({ error: "Name, prompt and photo are required" });
    }

    // Upload vers Cloudinary
    const uploadedPhoto = await cloudinary.uploader.upload(photo);

    // Sauvegarde dans MongoDB
    const newPost = await Post.create({
      name,
      prompt,
      photo: uploadedPhoto.secure_url,
    });

    res.status(201).json({ success: true, data: newPost });
  } catch (error) {
    console.error("❌ Error creating post:", error);
    res.status(500).json({ success: false, error: "Failed to create post" });
  }
});

// 📌 Get All Posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find({}).sort({ createdAt: -1 }); // dernier d'abord
    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    console.error("❌ Error fetching posts:", error);
    res.status(500).json({ success: false, error: "Failed to fetch posts" });
  }
});

export default router;
