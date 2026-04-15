import app from "./app";
import { config } from "./config/config";
import { initDB } from "./config/db";
import { systemAutoReturnJob } from "./jobs/systemReturn.job";

const port =config.port;

async function startServer() {
  try {
    await initDB(); 

    app.listen(port, () => {
      console.log(`Server is running on ${port}`);
      systemAutoReturnJob()
    });
  } catch (error) {
    console.error("Server start failed:", error);
  }
}

startServer();