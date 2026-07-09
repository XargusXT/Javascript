//Hacer una peticion cuando el sitio necesita credenciales
//Basico,usuario y contrasenia
let usuario='usuario01';
let password='123456';
fetch('https://jsonplaceholder.typicode.com.posts',{
    method:'GET',
    credentials:'include',//para poner una credencial,debe incluir las credenciales que le vamos a pasar
    headers:{
        'Autorization':'Basic'+btoa(usuario+":"+password),//antes de hacer las solicitudes que se usan en el sitio 
        //btoa() es un metodo de javascript para transformar un string en un formato llamado base 64,necesita dos variables
        //Basic es la forma de pedir basicamente usuario y contrasenia,ademas,funcionaria sin poner usuario y contrasenia ,pero hay q agregarle seguridad
        'Content-Type':'application/json'

        /**
         * Tambien esta Bearer,ademas de Basic,no necesita la funcion btoa,pq este metodo funciona con tokens,no con usaurio y passwords
         */
    }

})
.then(respuesta=>respuesta.json())
.then(data=>console.log(daata))
.catch(error=>console.log(error));

//Otra forma,esto es para tokens
let token='MiToken';
fetch('https://jsonplaceholder.typicode.com.posts',{
    method:'GET',
    credentials:'include',
    headers:{
        'Autorization':'Bearer'+token,
        'Content-Type':'application/json'

    }

})
.then(respuesta=>respuesta.json())
.then(data=>console.log(daata))
.catch(error=>console.log(error));

//Hacer que busque primero informacion en el cache de la pc antes de ir al servidor a buscar informacion
let token2='MiToken';
fetch('https://jsonplaceholder.typicode.com.posts',{
    method:'GET',
    credentials:'include',
    cache:'only-if-cache',//forma de buscar el cache
    /**
     * default -hara que haga por default la forma de obtencion de datos,osea la forma predeterminada,como si no lo hubieran puesto
     * no-cache -siempre va a hacer una solicitud all servidor sin importar si hay una copia o no valida en el cache
     * no-store -el navegador ,cuando reciba una informacion no va  a hacer una coopia en el cache,no la va a almacenar
     * reload -forzar al navegador a descargar el recurso que ha busacdo en el servidor ,y si se encuentra una forma valida en el cache la va a descargar igualmente
     * force-cache -obligara al navegador a usar la copi en cache ,sin importar si esta caducada ,y sin consultar al servidor,hara todo eso a menos que no hay nada en cache
     * only-if-cached -el navegador solo va a usar la copia que se encuentre en cache si esta disponible,no va a realizar ninguna solicitud al servidor si no hay una copia en el cache
     */
    headers:{
        'Autorization':'Bearer'+token2,
        'Content-Type':'application/json'

    }

})
.then(respuesta=>respuesta.json())
.then(data=>console.log(daata))
.catch(error=>console.log(error));

//redirecciones
/**
 * Se realiza una solicitud al servidor pero semudo a otro sitio,este te dice a donde ir para llegar a esa direccion,para eso sirve el rediccionamiento,para cuando vayamos a una
 * direccion y no este entonces te mande pra otro lugar
 */

let token3='MiToken';
fetch('https://jsonplaceholder.typicode.com.posts',{
    method:'GET',
    credentials:'include',
    cache:'only-if-cached',
    redirect:'error',//segun el valor entonces fetch manejara las direcciones
    /**
     * follow -valor predeterminado(osea que si no lo pones igual ,fetch lo hara de esa forma),el navegador seguira todas las redirecciones que reciba hasta que lo q reciba no se una redireccion
     * o se agote la cantidad de redirecciones,el maximo es 20,si se agota entonces se va para el catch ,pq ocurre un error en la carga
     * 
     * error -promesa rechazara con un error de tipo type-error en cuanto el navegador encuentre una redireccion
     * manual -no sigue automaticamente ,va a devolver el codigo de la redireccion para poder especificar en el codigo que va a suceder segun la respuesta recibida
     * para este el primer then seria(response=>response.type==='opaqueredirect){
     * let nueva_ubicacion=response.headers.get('location);
     * console.log('Redirigiendo',nueva_ubicacion)
     * else{
     * return response.json();
     * }
     * }
     */
    headers:{
        'Autorization':'Bearer'+token3,
        'Content-Type':'application/json'
    }

})
.then(respuesta=>respuesta.json())
.then(data=>console.log(daata))
.catch(error=>console.log(error));