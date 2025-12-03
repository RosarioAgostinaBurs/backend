import express from 'express';
import UserController from '../controllers/userController.js';

const rutas = express.Router();

import {validarToken} from "../middlewares/auth.js";
import isAdmin from "../middlewares/isAdmin.js";

rutas.post('/auth', UserController.auth);
rutas.get('/', validarToken, isAdmin, UserController.getAllUsers);
rutas.get('/:id', validarToken, UserController.getUserId);
rutas.post('/', UserController.postUser);
rutas.delete('/:id', validarToken, isAdmin, UserController.deleteUser);
rutas.put('/:id', validarToken, isAdmin, UserController.updateUser);

export default rutas;