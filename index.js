import express from "express";
import path from "path";
import { getProducts } from "./src/controllers/product.controller.js";

const app = express();

app.get("/", getProducts);
//app.use(express.static('src/views'));

//why we don't necessarily require app.use(express.static(...)) here?
/**
 * //No — you don't need app.use() to serve a single HTML file from a route; res.sendFile(...) 
 * returns the file as the response so the browser shows the page.
 */
// Because we want to serve a specific HTML file for the root route,
// rather than serving static files from a directory.
// Tip: If index.html references CSS/JS, add express.static (or routes for those assets) to avoid 404s.

export default app;
