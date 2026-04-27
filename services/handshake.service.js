const axios = require('axios');
const config = require('../config/api.config');

class HandshakeService {

  static async initiateHandshake() {
    try {
      const response = await axios.post(
        `${config.baseURL}/initiate-handshake`,
        {
          platform_name: config.platformName,
          platform_key: config.platformKey,
          platform_secret: config.platformSecret,
          callback_url: "http://localhost:3000/callback"
        }
      );

      console.log("\n🔐 Handshake Initiated:");
      console.log(response.data);

      return response.data.data;

    } catch (error) {
      console.error("\n❌ Initiate handshake failed:");
      console.error(error.response?.data || error.message);
    }
  }

  static async completeHandshake(handshakeToken) {
    try {
      const response = await axios.post(
        `${config.baseURL}/complete-handshake`,
        {
          handshake_token: handshakeToken,
          platform_key: config.platformKey
        }
      );

      console.log("\n✅ Handshake Completed:");
      console.log(response.data);

      return response.data.data;

    } catch (error) {
      console.error("\n❌ Complete handshake failed:");
      console.error(error.response?.data || error.message);
    }
  }
}

module.exports = HandshakeService;