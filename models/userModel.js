import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const mySchema = new Schema({
    nombre: {
        type: String,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    contrasena: String,
    rol: {
        type: String,
        enum: ['usuario', 'admin'],
        default: 'usuario'
    },
});

const model = mongoose.model('users', mySchema);

export default model;