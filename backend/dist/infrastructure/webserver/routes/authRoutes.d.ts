import { Router } from 'express';
import { AuthController } from '../../../interfaces/controller/AuthController';
export default _default;
/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Autenticación de usuarios
 */
declare function _default(authController: AuthController): Router;
