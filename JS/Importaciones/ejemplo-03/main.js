import { mostrar } from "./mostrar.js";

const m=document.getElementById('m');

let lista=['Alberto',"Francis","Hector"];

const elemento=mostrar(lista);
m.textContent=elemento;
