document.addEventListener("DOMContentLoaded", function(){




//Imprime un mensaje de bienvenida en la consola
console.log("Sistema EBAC de Registro de Alumnos");

var form = document.getElementById("registration form");
var Addbutton = document.getElementById("Add-button");
var consultButton = document.getElementById("consult-button");
var deleteButton = document.getElementById("delete-button");

form.addEventListener("submit",agregarAlumno);

form.style.display="none";

Addbutton.addEventListener("click",function(event){
    form.style.display="flex";
})

consultButton.addEventListener("click", consultarRegistros);

deleteButton.addEventListener("click", eliminarAlumno);

//Se define un arreglo de registro con datos de alumnos en EBAC
var registro = [

    //Se muestra de lista de alumnos por medio de objetos
    {nombre: "Ricardo Villanueva", edad: "33", zonaResidencia: "Zapopan", nombrePrograma: "Cientifico de Datos", email: "r_villanuevac@hotmail.com"},
    {nombre: "Mario Alberto", edad: "35", zonaResidencia: "CDMX", nombrePrograma: "Programador Front End", email: "m.villanueva@hotmail.com"},
    {nombre: "Michelle Cardenas", edad: "25", zonaResidencia: "GDL", nombrePrograma: "Cientifico de Datos", email: "mich.cardenas@gmail.com"},
    {nombre: "Maximiliano Cardenas", edad: "30", zonaResidencia: "CDMX", nombrePrograma: "Desarrollador Full Stack Python", email: "maxce@hotmail.com"},
    {nombre: "Alan Aldana", edad: "32", zonaResidencia: "CDMX", nombrePrograma: "Backend Java", email: "aldana@hotmail.com"},
];


//Funcion que permite agregar un nuevo alumno al erreglo de registro
function agregarAlumno(event){

    event.preventDefault();
    
 //Se le solicita informacion al usuario para el registro de un nuevo alumno
 var nombre = document.getElementById("name-input").value;
 var zonaResidencia = document.getElementById("locality-input").value;
 var edad = document.getElementById("age-input").value;
 var nombrePrograma = document.getElementById("course-input").value;
 var email = document.getElementById("email-input").value;
 

 //Crea un objeto que se llama nuevoAlumno con los datos ingresados
 var nuevoAlumno = {nombre: nombre, edad: edad, zonaResidencia: zonaResidencia, nombrePrograma: nombrePrograma, email: email};



 //Agrega la informacion nuevoAlumno al arreglo
 registro.push(nuevoAlumno);

  var nombre = document.getElementById("name-input").value = "";
 var zonaResidencia = document.getElementById("locality-input").value = "";
 var edad = document.getElementById("age-input").value = "";
 var nombrePrograma = document.getElementById("course-input").value = "";
 var email = document.getElementById("email-input").value = "";

 form.style.display="none";

}



//Funcion para consuktar los registros de los alumnos
function consultarRegistros(){
    
    //Este ciclo for itera sobre cada uno de los registros del arreglo
      /*for(var i = 0; i < registro.length; i++){

        //Esta lista de console.log permite ver al usuario el registro en la consola
      console.log("Nombre: " + registro[i].nombre);
      console.log("Edad: " + registro[i].edad);
      console.log("Zona de Residencia: " + registro[i].zonaResidencia);
      console.log("Nombre del programa: " + registro[i].nombrePrograma);
      console.log("Email: " + registro[i].email); 
    };*/
    console.table(registro);

}


//Esta funcion permite generar un nuevo arreglo que no contenga la informacion del alumno deseado
function eliminarAlumno (){

    //Solicita al usuario el nombre del alumno a eliminar
 var nombreAeliminar = prompt ("Ingresa el nombre del alumno a eliminar");
 
 //Utiliza el metodo filter para crear un nuevo arreglo sin el alumno a eliminar
 registro = registro.filter(alumno => alumno.nombre !== nombreAeliminar);

}
  

//Ciclo do while permite repetir el menu cuando es indicado hasta que no se cumpla la condicion
//do{

    //Variable que toma la eleccion del usuario para ejecutar la funcion indicada
//var opcion = prompt("Seleccione una opcion: \n1. Agregar registro \n2. Consultar registro nuevos alumnos \n3. Eliminar registro \n4. Salir");


//Se de clara este if para dar a elegir el usuario la opcion que quiera

/*if(opcion === "1"){
    agregarAlumno();
} else if(opcion === "2"){
    consultarRegistros();
} else if(opcion === "3"){
    eliminarAlumno();
} else if("Salida"){
    alert("Salir del sistema");
} else{
    alert("Opcion invalida, elige otra");
}

//Esta variable nos permite elegir si hacemos otra accion o cerramos el ciclo
  var continuar = prompt("¿Deseas hacer otra accion? S/N");


  //while que se encarga de cerrar el ciclo
} while(continuar === "s"); 
*/
})


