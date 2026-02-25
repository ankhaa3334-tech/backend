const { v2: cloudinary } = require("cloudinary");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadDishImage = async (req, res) => {
  const { imageData } = req.body;

  if (!imageData) {
    return res.status(400).json({ message: "imageData is required" });
  }

  if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    return res.status(500).json({ message: "Cloudinary env vars are missing" });
  }

  try {
    const uploaded = await cloudinary.uploader.upload(imageData, {
      folder: "food-delivery/dishes",
      resource_type: "image",
    });

    return res.status(200).json({ imageUrl: uploaded.secure_url, publicId: uploaded.public_id });
  } catch (error) {
    return res.status(500).json({ message: "Failed to upload image", error: error.message });
  }
};

module.exports = uploadDishImage;
