/*CREAR CONEXIÓN*/
const mysql = require('mysql2');
const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'tienda2'
});

conexion.connect((error) => {
    if (error) {
        console.error('Error de conexión: ' + error);
    }else {
        console.log('Conexión exitosa a la base de datos');
    }
});

/*CREATE*/
/*const insertar=`
INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?), (?, ?, ?), (?, ?, ?);`;

conexion.query(
    insertar,
    ['Producto A', 10.99, 100, 'Producto B', 15.99, 50, 'Producto C', 20.99, 25],
    (error, resultado) => {
        if (error) throw error;
        console.log('Productos registrados');
    }
);*/

/*READ - MOSTRAR */
/*const mostrar = 'SELECT * FROM productos';
conexion.query(mostrar,(error,resultado)=>{
    if(error) throw error;
    console.log("Lista de Productos: ");
    console.log(resultado);
});*/

/*UPDATE - ACTUALIZAR*/
/*const actualizar=`
UPDATE productos SET stock=? WHERE id=?`;
conexion.query(
    actualizar,
    [0, 1],
    (error,resultado)=>{
        if(error) throw error;
        console.log("Producto actualizado");
    }
);*/

/*DELETE - ELIMINAR*/
const eliminar=`
DELETE FROM productos WHERE stock=0`;
conexion.query(
    eliminar,   
    (error,resultado)=>{
        if(error ) throw error;
        console.log("Producto eliminado");
    }
);