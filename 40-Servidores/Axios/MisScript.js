function Obtener(){
    axios.get('https://jsonplaceholder.typicode.com.posts')//mando la url que quiero ver
.then(function(respuesta){//cuando se ejecute la promesa
    let lista=document.getElementById('lista');//se crea un elemento lista referenciado al ul del html
    for (let index = 0; index < respuesta.data.length; index++) {//mientras que index sea menor que la cantidad de datos de respuesta
        let elemento=document.createElement('li');//se creara un elemento de tipo li
        elemento.innerText=respuesta.data[index].title;//cuyo texto sera igual al elemento numero index de respuesta
        lista.appendChild(elemento);//se agrega a la lista
    }
})
.catch(function(error){//si falla retorna un error
    console.log(error);
})
}