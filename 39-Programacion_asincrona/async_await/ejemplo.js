async function myFunction() {
    document.writeln('Esto es una funcion asincrona')
}

async function fetchProducts() {
    const response=await fetch('persona.json');
    if(!response.ok){
        throw new Error(`HTTP error: ${response.status}`);
    }
    const data=await response.json();
    return data;
}

const promise=fetchProducts();
promise.then((data)=>{
    console.log(data[0].name);
})
.catch((error)=>{
    console.error(`Could not get products: ${error}`)
})

//se puede hacer incluso comoun try catch
