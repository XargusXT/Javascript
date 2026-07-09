async function crearPost(titulo,contenido){
    //para usar post y get se necesita conocer de antemano la api y e tipo de informcaion que posee
    try {
        let respuesta=await fetch('https://jsonplaceholder.typicode.com.posts',{
            method: "POST",//propiedades del objeto init,es get,post,put,delete,en mayusculas
            headers: {
                "Content-type":"aplication/json"//content-type especifica el tipo de contentido presente en el cuerpo de la solicitud,le estamos diciendo el tipo de datos que le estamos enviando
            },//es importante el tipo de contenido correcto en los encabezados de las solicitudes
            body:JSON.stringify({
                title:titulo,
                body:contenido,
                userId:1
            }),//body es el cuerpo de lo que voy a enviar ,seria el mensaje en si mismo,se hace con una cadena de texto
            //stringify es un metodo javascript que convierte a un objeto de javascript en una cadena Json y como esta esperando un json se convierte el objeto en json antes de enviarlo
        })//url y luego un objeto donde se brinda informacion adicional
    if(!respuesta.ok){//si la respuesta estuvo bien entonces:
            throw new Error("Error en la solicitud: "+respuesta.statusText);
            
        }
        //solo se ejecutara lo siguiente si no ha ocurrido error,ya que el rror de arriba interrumpe el flujo
        let data=await(respuesta.json());
        console.log('Registro creado',data);
    } catch (error) {
        console.log(error);
    }
}

crearPost("Mi titulo de ejemplo","contenido de ejemplo");
