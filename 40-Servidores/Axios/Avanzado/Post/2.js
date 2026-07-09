axios.get('https://jsonplaceholder.typicode.com/posts')
.then(respuesta=>console.log(respuesta.data))
.catch(error=>console.log(error))//reduccion de axios,formula mas basica,pedido:espera de respuesta y captura de error
//se puede hacer post ,put  ,etc

//esa fue la forma mas basica de axios

//POST
let datos={
    title:'Nuevo post',
    body:'Mi contenido'
}

axios.post('https://jsonplaceholder.typicode.com/posts',datos)//datos es la variable init
.then(respuesta=>console.log('El post fue creado con exito',respuesta.data))
.catch(error=>console.log('Error al publicar:',error))

//para hacer solicituddes simultaneas (axios.all() y axios.spread())
let pedido1=axios.get('https://api.ejemplo.com/data1');
let pedido2=axios.get('https://api.ejemplo.com/data2');
let pedido3=axios.get('https://api.ejemplo.com/data3');

axios.all([pedido1,pedido2,pedido3])//-hara que todas estas peticiones se AudioProcessingEvent,mandando por parametros un array donde estan los pedidos
.then(axios.spread((respuesta1,repuesta2,respuesta3)=>{
    
}))//spread se refiere a distribuir ,va a distribuir la respuesta en 3 variables distintas
.catch(error=>{
    //manejar Errores
})//aios.all() toma un array de promesas y cuando se cumplan ya sea con exito o con error la distribuye y listo

//INTERCEPTORES
//se basan en contactar primero con las solicitudes antes de que llegue a el punto de que el codigo lo analice
//ayuda a hacer acciones antes de ser pasadas por la aplicacion

//hay interceptores de solicitud y estan los de respuestas
/**
 * los de solicitud te permiten modificar las solicitudes antes de que llegue a la aplicacion
 * los de respuestas es luego de haber sido analizados por al aplicacion
 */

let miToken='Este_es_mi_token';
axios.interceptors.request.use(//al poner esto ,este interceptor se aplicara a cadauna de las solicitudes que se haran a aprtir de ese momento en ese archivo,pero si  se hace con modulos entonces solo trabajara con la solicitud de ese modulo
    (config)=>{//crea una variable con cualquier tipo de nombre,pero lo que hara es meterse en el header de la solicitud ,va a autorizacion y lo iguala al Bearer con el valor de Mitoken,es como cambiar la forma de autenticacion
        config.headers.Autorization=`Bearer ${miToken}`;
        return config;
    },(error)=>{
        return Promise.reject(error);//retornara el error del pedido de la intercepcion
    }
)//interceptor

//otro interceptor,este es de respuesta
axios.interceptors.response.use(
    (respuesta)=>{
        respuesta.data.customfield='nuevo_campo';//se aniade al campo personalizado
        return respuesta;
    },(error)=>{
        return Promise.reject(error);
    }
)