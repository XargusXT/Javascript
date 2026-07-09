export const formatearNumero=(numero)=>{
    return new Intl.NumberFormat('es-ES').format(numero);
};