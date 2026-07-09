let nombre="Juan";
let apellido="Perez";

document.writeln('Nombre:'+nombre+ '<br>'+'Apellido:'+apellido);//se concatena con el +

//otra forma

document.writeln('<br>');
let saludo=nombre.concat(apellido);//significa q en la variable saludo se le concatena a nombre el apellido
//no es muy utilizado
document.writeln(saludo);

//otra forma es con la ,
document.writeln('<br>');
document.writeln(nombre," ",apellido);
