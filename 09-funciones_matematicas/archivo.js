var precio = Math.round(399.53);
//Math es una clase q contiene funciones matematicas
//Math.round redondea el valor q se ponga entre el parentesis
document.writeln('precio redondeado:'+precio);
document.writeln('<br>');
var precio=Math.ceil(299.2);//redondea sin importar el decimal,solo enteros
document.writeln('precio redondeado:'+precio);
document.writeln('<br>');
var precio=Math.floor(540.9);//redondea sin importar el decimal,pero lo hace hacia abajo
document.writeln('precio redondeado:'+precio);
document.writeln('<br>');

var seno=Math.sin(45);
document.writeln('seno de 45:'+seno);//halla el seno de el valor q pongas entre las parentesis
document.writeln('<br>');
/**
 * Math.cos()-es para coseno
 * Math.tan()-es para tangente
 */

var expo=Math.exp(2);//el exponencial de un numero
document.writeln('exponencial de 2:',expo);
document.writeln('<br>');

var logaritmo=Math.log(10)//hallar el logaritmo
document.writeln('logaritmo de 10:',logaritmo);
document.writeln('<br>');

var absoluto=Math.abs(-10);//hallar el valor absoluto de un numero
document.writeln('Valor absoluto de -10:',absoluto);
document.writeln('<br>');

var maximo=Math.max(10,50,600,1,8);//halla el valor maximo de secuencia
document.writeln('Mayor valor:',maximo);
document.writeln('<br>');

var minimo=Math.min(10,50,600,1,8);//halla el valor minimo de secuencia
document.writeln('Menor valor:',minimo);
document.writeln('<br>');

var aleatorio=Math.random();//trae un valor random
//si pones un rango seria entonces MAth.random(valor inicial,valor tope);
var aleatorio =Math.round(Math.random()*100);//para poner un valor entero entre 0 y el valor q multiplique a random
document.writeln('Valor random:',aleatorio);
document.writeln('<br>');

var valor=Math.sqrt(81);//raiz cuadrada
document.writeln('raiz cuadrada:',valor);
document.writeln('<br>');

var exponente=Math.pow(4,2)//halla la potencia del primer numero del parentesis elevado al segundo
document.writeln('potencia de 4^2:',exponente);
document.writeln('<br>');