export const mostrar=(lista)=>{
    let valor=''
    for (const elemento of lista) {
        valor=valor+" "+elemento;
    }
    return valor;
}