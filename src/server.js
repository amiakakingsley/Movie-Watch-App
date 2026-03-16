import express from 'express';
import {config} from 'dotenv'


// import routes
import user from "./routes/AuthenticationRouter.js"
import movieRoute from "./routes/movieRoute.js"
import {connectDB, disconnectDB} from './config/bd.js'
import { error, log, timeLog } from 'console';


config();
connectDB();

const app = express(); np

app.use("/movie", movieRoute);
app.use("/user", user);


const PORT = 5000;
const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
 
//Handle unhandle promises rejection (e.g database connection error)
process.on("unhandledRejection", (err) => {
  console.error("unhandled Rejection", err)
  server.close(async () => {
    await disconnectDB();
    process.exit(1);
  })
})

//Handle uncaught exception 
process.on("uncaughtException", async (err) => {
  console.error("uncaught exception", err);
  await disconnectDB();
  process.exit(1);

})

//Greatful Shutdown
process.on("SIGTERM", async() => {
  console.log("SIGTERM RECIEVED, shuting down grafully");
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  })
  
})
