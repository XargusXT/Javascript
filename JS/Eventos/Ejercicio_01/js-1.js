let label1=document.getElementById('texto');
let label2=document.getElementById('texto2');
let formulario=document.getElementById('formulario');

if(label1.value!="" && label2.value!=""){
    formulario.addEventListener('submit',function(evento){alert("Acceso Denegado");evento.preventDefault();})
}else{
    alert('Aun hay un campo vacio');
}