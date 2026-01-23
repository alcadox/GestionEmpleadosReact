const express = require("express");
const app = express();
const mysql = require("mysql"); // https://github.com/mysqljs/mysql npm install mysqljs/mysql
const cors = require("cors"); //https://www.npmjs.com/package/cors npm i cors
   
//const port = 3000
   
app.use(cors());
app.use(express.json());
 
// configuracion de la base de datos
const db = mysql.createConnection({
  user: "root",
  host: "localhost",
  password: "",
  database: "usuarios",
});

// ruta de prueba
app.get('/', (req, res) => {
  res.send('Hello World!')
})

// ruta para obtener todos los usuarios, haremos esto para cargar todos los usuarios
// en una tabla desde el frontend, será la vista principal
app.get("/todosUsuarios", (req, res) =>{
    const consulta = "SELECT * FROM usuario";

    db.query(consulta, (error, resultado) =>{
        if (error){
            console.log(error);
            return res.json(error);
        }
        return res.json(resultado);
    });

});

// ruta para insertar/registrar un nuevo usuario
app.post("/registrarUsuario", (req, res) =>{
    const nombre = req.body.name;
    const correo = req.body.email;
    const contrasena = req.body.password;

    // validacion simple para verificar que no vengan campos vacios
    if (!nombre || !correo || !contrasena) return res.json("empty");

    if (correo.includes("@") == false){ // validacion simple para verificar que el correo tenga un formato valido
        return res.json("invalid");
    }

    // consulta para insertar el nuevo usuario
    db.query(
        "INSERT INTO usuario (name, email, password) VALUES (?,?,?)",
        [nombre, correo, contrasena],
        (error, resultado) =>{ 
            if (error){
                console.log(error);
                return res.json(error);
            }
            return res.json(resultado);
        }
    );

});

// ruta para obtener los detalles de un usuario en particular
app.get("/detallesUsuario/:id", (req, res)=>{
    const id = req.params.id;

    db.query("SELECT * FROM usuario WHERE id = ?", id, (error, resultado) =>{
        if (error){
            console.log(error);
            return res.json(error);
        }
        return res.json(resultado);
    });

});

// ruta para eliminar un usuario
app.delete("/eliminarUsuario/:id", (req, res) =>{
    const idUsuario = req.params.id;
    const consulta = " DELETE FROM usuario WHERE id = ? ";

    db.query(consulta, [idUsuario], (error, resultado) =>{
        if (error) return res.json(error);
        return res.json(resultado);
    });
});

app.put("/actualizarUsuario/:id", (req, res) =>{
    const idUsuario = req.params.id;
    const consulta = "UPDATE usuario SET `name`= ?, `email`= ?, `password`= ? WHERE id = ?";
    const valores = [
        req.body.name,
        req.body.email,
        req.body.password,
    ];

    // Validar campos vacíos
    if (valores.some(valor => !valor)) {  // some devuelve true si al menos un campo está vacío
        return res.json("empty"); // retorna inmediatamente y no sigue ejecutando
    }

    // Validar correo
    if (!req.body.email.includes("@")) {
        return res.json("invalid");
    }

    db.query(consulta, [...valores, idUsuario], (error, resultado) => {
        if (error) return res.json(error);
        return res.json(resultado);
    });
});

// insertar usuarios de prueba
app.post("/insertarUsuariosDePrueba", (req, res) =>{
    const usuariosDePrueba = [];
    for (let i = 1; i <= 20; i++){
        usuariosDePrueba.push([`Usuario ${i}`, `
            usuario${i}@gmail.com`,
            `contrasena${i}`
        ]);
    }

    const consulta = "INSERT INTO usuario (name, email, password) VALUES ?";

    db.query(consulta, [usuariosDePrueba], (error, resultado) => {
        if (error) {
            console.log(error);
            return res.json(error);
        }
        return res.json(resultado);
    });
});

// log para verificar que el servidor funciona
app.listen(3001, () => {
    console.log("El servidor esta en escucha en el puerto 3001");
});