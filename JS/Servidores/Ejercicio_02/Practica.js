let titulo=document.getElementById('Titulo').value;
let contenido=document.getElementById('contenido').value;
let botonPostear=document.getElementById('botonPostear');
let numeroAct=document.getElementById('numeroAct').value;
let TituloAct=document.getElementById('TituloAct').value;
let contenidoAct=document.getElementById('contenidoAct').value;
let botonAct=document.getElementById('botonAct');
let numeroEl=document.getElementById('numeroEl').value;
let botonEliminar=document.getElementById('botonEliminar');
let selector=document.getElementById('Selector').value;
let numeroCambio=document.getElementById('numeroCambio').value;
let cambio=document.getElementById('cambio').value;
let botonCambio=document.getElementById('botonCambio');

botonPostear.addEventListener('click',Agregar(Titulo,contenido));

async function Agregar(Titulo,contenido) {
    try {
        let respuesta=await fetch('https://jsonplaceholder.typicode.com.posts',{
            method:"POST",
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify({
                title:titulo,
                body:contenido,
                UserId:1
            })
        });
        if(!respuesta.ok){
            throw new Error("Error madafaquer",respuesta.statusText);
        }
        let data=await(respuesta.json());
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

botonAct.addEventListener('click',Actualizar(numeroAct,TituloAct,contenidoAct));

async function Actualizar(numeroAct,TituloAct,contenidoAct) {
    let directorio='https://jsonplaceholder.typicode.com.posts'+"/"+numeroAct;
        let respuesta=await fetch(directorio,{
            method:"PUT",
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify({
                body:contenidoAct,
                title:TituloAct
            })
        })
        .then(respuesta=>respuesta.json())
        .then(data=>console.log(data))
        .catch(error=>console.log(error))
}

botonEliminar.addEventListener('click',Eliminar(numeroEl));

async function Eliminar(numeroEl) {
    let directorio='https://jsonplaceholder.typicode.com.posts'+"/"+numeroAct;
    let respuesta=await fetch(directorio,{
            method:"DELETE"
        })
        .then(respuesta=>respuesta.json())
        .then(data=>console.log(data))
        .catch(error=>console.log(error))
}

botonCambio.addEventListener('click',Cambio(numeroCambio,cambio,selector));

async function Cambio(numeroCambio,cambio,selector) {

    if(selector="titulo"){
        let directorio='https://jsonplaceholder.typicode.com.posts'+"/"+numeroCambio;
        let respuesta=await fetch(directorio,{
            method:"PATCH",
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify({
                title:cambio
            })
        })
        .then(respuesta=>respuesta.json())
        .then(data=>console.log(data))
        .catch(error=>console.log(error))
    }else{
        let directorio='https://jsonplaceholder.typicode.com.posts'+"/"+numeroCambio;
        let respuesta=await fetch(directorio,{
            method:"PATCH",
            headers:{
                "Content-type":"application/json"
            },
            body:JSON.stringify({
                body:cambio
            })
        })
        .then(respuesta=>respuesta.json())
        .then(data=>console.log(data))
        .catch(error=>console.log(error))
    }
}
