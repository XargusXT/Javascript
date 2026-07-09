let nombre,edad;
nombre=prompt('Ingrese su nombre:');
edad=parseInt(prompt('Ingrese su edad:'));//o edad=parseInt(edad);

if(edad>=18){
    document.writeln('Bienvenido al sitio web ',nombre);
}else{
    document.writeln('Eres menor de edad,no puedes entrar ',nombre);
}

//Se pueden anidar los if dentro de if o los if dentro de los else


//switch-case
let valor;
valor=parseInt(prompt('Ingrese valor entre 1 y 3:'));
document.writeln("<br>");
switch (valor) {
    case 1:
        document.writeln("EL valor es 1");
        break;

    case 2:
        document.writeln("El valor es 2");
        break;
        
    case 3:
        document.writeln("EL valor es 3");
        break;

    default:
        document.writeln("El valor que ingreaste no esta permitido");
        break;
}

let color;
color=prompt("Ingrese un color primario:");
document.writeln("<br>");
switch (color) {
    case 'rojo':
        document.writeln("rojo");
        break;
    case 'azul':
        document.writeln("azul");
        break;
    case 'amarillo':
        document.writeln("amarillo");
        break;

    default:
        document.writeln("No es un color primario");
        break;
}