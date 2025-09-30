import express from "express";
import hbs from "hbs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

// Rutas básicas
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Motor de vistas
app.set("view engine", "hbs");
app.set("views", path.join(__dirname, "views"));
hbs.registerPartials(path.join(__dirname, "views", "partials"));

// Formularios y JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

app.set("port", process.env.PORT || 3000);

export { app };
