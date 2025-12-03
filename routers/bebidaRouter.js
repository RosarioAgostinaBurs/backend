import express from 'express';
import BebidaController from '../controllers/bebidaController.js';

const rutas = express.Router();

import {validarToken} from "../middlewares/auth.js";
import isAdmin from "../middlewares/isAdmin.js";

rutas.get('/', BebidaController.getAllBebidas);
rutas.get('/:id', BebidaController.getBebidaId);
rutas.post('/', validarToken, BebidaController.postBebida);
rutas.delete('/:id', validarToken, isAdmin, BebidaController.deleteBebida);
rutas.put('/:id', validarToken, isAdmin, BebidaController.updateBebida);

export default rutas;