let listaUsuarios = [];
let contenido = [];

function agregarUsuario() {
    
 let Usuario = {
    nombre: document.getElementById("nombre").value,
    email: document.getElementById("email").value,
    edad: document.getElementById("edad").value
 }   
 
 listaUsuarios.push(Usuario);
 
 contenido = JSON.stringify(listaUsuarios, null, 2);

 document.getElementById("resultado").textContent = contenido;

}

function descargarJSON() {
    
    let enlace = document.createElement("a");
    enlace.href = "data:text/json;charset=utf-8," + encodeURIComponent(contenido);
    enlace.download = "usuarios.json";
    enlace.click();

}