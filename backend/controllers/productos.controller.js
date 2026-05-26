import {TablaProductos} from '../modules/productos.model.js';

TablaProductos.create({
    producto: 'Lápiz',
    stock: 100,
    precio: 10
});

TablaProductos.create({
    producto: 'Goma',
    stock: 30,
    precio: 5
});

TablaProductos.create({
    producto: 'Cuaderno',
    stock: 60,
    precio: 20
});

export const test = () => console.log("Si se está llamando el controlador correctamente");