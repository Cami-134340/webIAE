import { app } from "./config.js";
import bcrypt from "bcryptjs";
import hbs from "hbs"; 

// Helper eq para los selects
hbs.registerHelper("eq", (a, b) => a === b);

// Productos iniciales
let productos = [
  { id: 1, nombre: "Laptop HP", precio: 850, categoria: "Computadoras", stock: 10, imagen: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=400" },
  { id: 2, nombre: "Mouse Inalámbrico", precio: 25, categoria: "Accesorios", stock: 50, imagen: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400" },
  { id: 3, nombre: "Teclado Mecánico", precio: 75, categoria: "Accesorios", stock: 30, imagen: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400" }
];
let nextId = 4;

// Usuario 
const usuarios = [
  { usuario: "admin", password: bcrypt.hashSync("1234", 10) }
];

// Rutas
app.get("/", (req, res) => res.redirect("/login"));

app.get("/login", (req, res) => {
  // Pasar el parámetro error  si existe
  res.render("login", { 
    error: req.query.error 
  });
});

app.post("/login", (req, res) => {
  const { usuario, password } = req.body;
  const u = usuarios.find(x => x.usuario === usuario);

  if (u && bcrypt.compareSync(password, u.password)) { //password es el 1234 y el u.password es el hash y el bcrypt.compareSync los compara
    res.redirect("/portada");
  } else {
    //msj de error
     res.redirect("/login?error=Usuario+o+contraseña+incorrectos");
  }
});

// Ruta para ver el hash del usuario admin
app.get("/api/hash", (req, res) => {
  const user = usuarios[0]; // (admin)
  res.json({
    usuario: user.usuario,
    hash: user.password
  });
});

app.get("/portada", (req, res) => res.render("portada"));
app.get("/productos", (req, res) => res.render("productos", { productos }));

// Formulario para crear producto
app.get("/productos/nuevo", (req, res) => {
  res.render("form-producto", {
    titulo: "Agregar Producto",
    producto: { nombre: "", precio: "", categoria: "", stock: "", imagen: "" }, //un objeto vacío, porque es un formulario para crear
    accion: "/productos/nuevo",  
    esEdicion: false //porque todavía no se está editando.
  });
});

// Crear producto
app.post("/productos/nuevo", (req, res) => {
  const { nombre, precio, categoria, stock, imagen } = req.body; //req.body, el servidor extrae los datos
  productos.push({
    id: nextId++,
    nombre,
    precio: +precio,
    categoria,
    stock: +stock,
    imagen: imagen || "https://via.placeholder.com/150" //utiliza la imagen , pero si el valor es falso, usa la URL del placeholder
  });
  res.redirect("/productos");
});

// Formulario para editar producto
app.get("/productos/editar/:id", (req, res) => { //busca el producto por el ID
  const producto = productos.find(p => p.id == req.params.id);
  if (!producto) {
    return res.redirect("/productos"); 
  }
  res.render("form-producto", {
    titulo: "Editar Producto",
    producto,
    accion: `/productos/editar/${req.params.id}`, 
    esEdicion: true
  });
});

// Editar producto
app.post("/productos/editar/:id", (req, res) => {
  const i = productos.findIndex(p => p.id == req.params.id);
  if (i >= 0) {
    productos[i] = {
      id: +req.params.id,
      nombre: req.body.nombre,
      precio: +req.body.precio,
      categoria: req.body.categoria,
      stock: +req.body.stock,
      imagen: req.body.imagen || productos[i].imagen //si no le pasamos imagen nueva, conserva la anterior
    };
  }
  res.redirect("/productos");
});

// Eliminar producto
app.post("/productos/eliminar/:id", (req, res) => {
  productos = productos.filter(p => p.id != req.params.id);
  res.redirect("/productos");
});

// Otras páginas
app.get("/acerca", (req, res) => res.render("acerca"));
app.get("/contacto", (req, res) => res.render("contacto"));
app.get("/ayuda", (req, res) => res.render("ayuda"));

// Servidor
app.listen(app.get("port"), () => {
  console.log("Servidor en http://localhost:" + app.get("port"));
});