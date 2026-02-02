import express from 'express';
const router = express.Router();

import {
    CheckEmailController,
    FindAllUserController,
    Greeting,
    LoginWithPasswordController,
    RegisterController,
    SearchUserByNameController,
    UpdateInforController,
} from '../controllers/user.controller.js';
import { CreateOTPController, LoginWithOTPController, VerifyWithOTPController } from '../controllers/otp.controller.js';
import { verifyOTPMiddleware } from '../middlewares/verifyOTP.middleware.js';
import {
    GenerateQRCodeController,
    LoginQRCodeController,
    VerifyQRCodeController,
} from '../controllers/qrcode.controller.js';
import { DeleteFileController, UploadFileController } from '../controllers/file.controller.js';
import {
  CreateRoomController,
  FindAllRoomController,
  FindRoomController,
} from "../controllers/message.controller.js";
const initWebRoutes = (app) => {
  /**
   * pre login
   */
  router.get("/hello", Greeting);
  router.post("/check/mail", CheckEmailController);
  router.post("/register", RegisterController);
  router.post("/file/upload", UploadFileController);
  router.post("/file/delete", DeleteFileController);
  /**
   * login
   */
  router.post("/login/password", LoginWithPasswordController);

  router.post("/generate/otp", CreateOTPController);
  router.post("/generate/qrcode", GenerateQRCodeController);

  router.post("/verify/otp", verifyOTPMiddleware, VerifyWithOTPController);
  router.post("/verify/qrcode", VerifyQRCodeController);

  router.post("/login/otp", verifyOTPMiddleware, LoginWithOTPController);
  router.post("/login/qr", LoginQRCodeController);
  router.post("/user/update", UpdateInforController);

  router.get("/search", SearchUserByNameController);
  router.get("/find/all", FindAllUserController);
  /**
   * message
   */
  router.post("/create/room", CreateRoomController);
  router.post("/find/room", FindRoomController);
  router.get("/find/all/room", FindAllRoomController);

  return app.use("/api", router);
};

export default initWebRoutes;
