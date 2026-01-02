import express from "express";
import "dotenv/config";
import createLogger from "./utils/logger.js"
import prisma from "./db.js"

//import utils
import createSecurity from "./utils/security.js";

//import middleware
import createAuthMiddleware from "./middleware/auth.js";

//import repo
import createUserRepository from "./repositories/user.repository.js";
import createTaskRepository from "./repositories/task.repository.js";

//import services
import createUserService from "./services/user.service.js";
import createTaskService from "./services/task.service.js";

//import controller
import createUserController from "./controllers/user.controller.js";
import createTaskController from "./controllers/task.controller.js";

//import routes
import createUserRoutes from "./routes/user.routes.js";
import createTaskRoutes from "./routes/task.routes.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(express.urlencoded({extended: false}));

//utils
const logger = createLogger();
const security = createSecurity();
const authMiddleware = createAuthMiddleware({security});

//repo
const userRepo = createUserRepository({prisma});
const taskRepo = createTaskRepository({prisma});

//services
const userService = createUserService({
  userRepo: userRepo,
  security: security
});

const taskService = createTaskService({
  taskRepo: taskRepo
});

//controllers
const userController = createUserController({userService, security});
const taskController = createTaskController({taskService})

//routes
const userRouter = createUserRoutes({ 
  userController, 
  authMiddleware 
});

const taskRouter = createTaskRoutes({
  taskController,
  authMiddleware
});

app.use("/api/users", userRouter);
app.use("/api/tasks", taskRouter);

//error handling
app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).json({
    status: "error",
    message: "An unexpected error occurred on our server. Please try again later" });
});

//start server
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});