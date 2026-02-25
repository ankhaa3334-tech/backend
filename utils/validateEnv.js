const requiredEnvVars = [
  "JWT_SECRET",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
  "MONGODB_URI",
];

const validateEnv = () => {
  const missing = requiredEnvVars.filter((key) => !process.env[key]);

  if (missing.length) {
    const message = [
      "Missing required environment variables:",
      ...missing.map((name) => `- ${name}`),
      "",
      "Create/update food-delivery-backend/.env with these values and restart the server.",
    ].join("\n");

    throw new Error(message);
  }
};

module.exports = validateEnv;
