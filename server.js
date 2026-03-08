//Imports
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./src/routes/authRoutes.js";
//import authauthMiddleware from "./src/middlewares/authMiddleware.js";

//var express = require('express');


// Instantiation server 

//var server = express();

dotenv.config();

const app = express();
app.use(express.json());

app.use("/api/auth", authRoutes);
//app.use("/api/auth", authauthMiddleware);
app.use(express.static("public"));

// configuration route
app.get('/', function (req, res) {
    res.setHeader('Content-Type', 'text/html');
    //res.status(200).send('<h1> Bonjour sur mon server </h1>');

});

//Mettre le serveur en écoute 

app.listen(8080, function(){
    console.log('Serveur en opérationnel');
    
});





