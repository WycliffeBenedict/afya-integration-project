const HandshakeService = require('./services/handshake.service');

const run = async () => {
  console.log("🚀 Afyanalytics Integration Starting...\n");

  const init = await HandshakeService.initiateHandshake();

  if (!init) {
    console.log("❌ Failed to initiate handshake");
    return;
  }

  const token = init.handshake_token;
  const expiresAt = init.expires_at;

  console.log("\n📌 Token received:", token);
  console.log("⏳ Expires at:", expiresAt);

  
  const result = await HandshakeService.completeHandshake(token);

  if (result) {
    console.log("\n🎉 SUCCESS!");
    console.log("Access Token:", result.access_token);
    console.log("Expires in:", result.expires_in_seconds, "seconds");
  }
};

run();