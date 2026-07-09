import { formatearNumero } from "./utils.js";
import {sumar,multiplicar} from "./math.js";

const resultado=sumar(5,3);
const multiplicador=multiplicar(5,3);
const numero=formatearNumero(multiplicador);

const s=document.getElementById('s');
const m=document.getElementById('m');

s.textContent=multiplicador;
m.textContent=resultado;