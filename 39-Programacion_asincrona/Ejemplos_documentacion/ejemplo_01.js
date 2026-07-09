const datoPersona=fetch('persona.json');
const DatoTrabajador=fetch('trabajador.json');
/*
Esto es para analizar lo sguiente,el Promise.all() recibe por parametros
un array de promesas ,dicho objeto returnara si todas y cada una de esas pormesas
se cumplen,si no se cumplen,mandaran un error que fue determinado en el catch
 */
Promise.all([datoPersona,DatoTrabajador])
.then((responses)=>{
    for (const element of object) {
        console.log(`${element.url}: ${element.status}`);
    }
})
.catch((error)=>{
    console.log(`Failed to fetch: ${error}`);
});

/*
Ahora vamos a Promise.any() que se encarga de lo mismo que Promise.all() basicamente,
salvo que solo con que una se cumpla lo hara todo,sino ,ya tu sabes,se va directo al 
catch
 */

Promise.any([datoPersona,DatoTrabajador])
.then((responses)=>{
    for (const element of responses) {
        console.log(`${element.url}: ${element.status}`);
    }
})
.catch((error)=>{
    console.log(`Error: ${error}`);
})