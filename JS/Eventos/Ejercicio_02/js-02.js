let enlace=document.getElementById('enlace');

function Bloqueo(evento){
    evento.preventDefault();
}

enlace.addEventListener('click',Bloqueo);