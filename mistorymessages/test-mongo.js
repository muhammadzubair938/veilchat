const mongoose = require("mongoose");

const uri = "mongodb+srv://zubair:IhoAaFpjseOdx6ci@myappcluster.0qwnmfv.mongodb.net/vailchat?retryWrites=true&w=majority";

(async () => {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await mongoose.connect(uri);
    console.log("✅ Connected to MongoDB successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Connection error:", error);
    process.exit(1);
  }
})();

