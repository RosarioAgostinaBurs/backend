import express from 'express';
import TragosController from '../controllers/tragosController.js';

const rutas = express.Router();

import {validarToken} from "../middlewares/auth.js";
import isAdmin from "../middlewares/isAdmin.js";

rutas.get('/', TragosController.getAllTragos);
rutas.get('/:id', TragosController.getTragoId);
rutas.post('/', validarToken, TragosController.postTrago);
rutas.delete('/:id', validarToken, isAdmin, TragosController.deleteTrago);
rutas.put('/:id', validarToken, isAdmin, TragosController.updateTrago);

export default rutas;