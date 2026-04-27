require('dotenv').config();

module.exports = {
  baseURL: process.env.BASE_URL,
  platformName: process.env.PLATFORM_NAME,
  platformKey: process.env.PLATFORM_KEY,
  platformSecret: process.env.PLATFORM_SECRET
};