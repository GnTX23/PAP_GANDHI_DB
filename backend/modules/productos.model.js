import {Schema, model} from 'mongoose';
const EsquemaProductos = new Schema({
    producto: String,
    stock: Number,
    precio: Number, 
}); //Esqueleto de una tabla

export const TablaProductos = new model('Tabla de Productos', EsquemaProductos); //crear la tabla con el esqueleto definido
