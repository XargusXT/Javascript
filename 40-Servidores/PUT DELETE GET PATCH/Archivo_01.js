//fetch('https://jsonplaceholder.typicode.com.posts');

//put,modificar,supongamos q se quiere modificar el archivo numero 5
/**
 * en el navegador luego del acceso final donde dice post luego se pone /5 para ver el 5
 * entonces seria:
 * fetch('https://jsonplaceholder.typicode.com.posts/5');
 */

//Metodo PUT
fetch('https://jsonplaceholder.typicode.com.posts/5',{
    method:"PUT",
    headers:{
        "Content-type":"application/json"
    },
    body:JSON.stringify(
        {
        title:'Nuevo titulo',
        body:"nuevo body"
    })
})
.then((respuesta)=>{respuesta.json()})
.then((data)=>{console.log(data);})
.catch(error=>console.error(error))

//Metodo DELETE: este esmas facil,solo en el url hay q decirle /numero y en method poner DELETE,y lo demas es solo ver cuando se ponga en formato JSON,mostrarlo o si hay algun error retornarlo en un catch
fetch('https://jsonplaceholder.typicode.com.posts/5',{
    method:"DELETE",
})
.then((respuesta)=>{respuesta.json()})
.then((data)=>{console.log(data);})
.catch(error=>console.error(error))

//Metodo PATCH:Es para modificar una parte,osea uno de los dos por ejemplo,o el titulo o el cuerpo
fetch('https://jsonplaceholder.typicode.com.posts/5',{
    method:"PATCH",
    headers:{
        "Content-type":"application/json"
    },
    body:JSON.stringify(
        {
        title:'Nuevo titulo'
    })
})
.then((respuesta)=>{respuesta.json()})
.then((data)=>{console.log(data);})
.catch(error=>console.error(error))
