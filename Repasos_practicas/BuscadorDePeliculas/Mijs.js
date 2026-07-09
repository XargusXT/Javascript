let selector=document.getElementById('MiSelector');
let input=document.getElementById('MiInput');
let boton=document.getElementById('miBoton');
let lista=document.getElementById('miListado');
let archivo='peliculas.json';

selector.addEventListener('change',CambiarArchivo);
selector.addEventListener('CambioModo',MensajeModo);
input.addEventListener('keydown',VerificaINput);
boton.addEventListener('click',Buscar);

function Buscar(){
    lista.innerHTML='';
    fetch(archivo)
    .then(respuesta=>respuesta.json())
    .then(function(salida){
        for(let item of salida.data){
            if(item.nombre.startsWith(input.value.toUpperCase())){
                let p=document.createElement('p');
                p.id=item.nombre;
                p.innerHTML=item.sinopsis;
                p.style.display='none';
                let li=document.createElement('li');
                li.innerHTML=item.nombre;
                li.addEventListener('mouseover',function(){
                    let p=document.getElementById(item.nombre);
                    p.style.display='block';
                });

                li.addEventListener('mouseout',function(){
                    let p=document.getElementById(item.nombre);
                    p.style.display='none';
                });
                li.appendChild(p);
                lista.appendChild(li);
            }
        }
    })
    .catch(function(error){
        console.log(error);
    });
}

function VerificaINput(evento){
    if((evento.keyCode <65 || evento.keyCode>90) && evento.keyCode != 32 && evento.keyCode !=8){
        evento.preventDefault();
    }
}

function CambiarArchivo(){
    archivo=selector.value;
    let evento=new CustomEvent('CambioModo');
    selector.dispatchEvent(evento);
}

function MensajeModo(){
    alert('Archivo de busqueda actual:'+selector.value);
}