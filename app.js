
function registrar() {

    let nombre = document.getElementById("nombre").value;
    let Cedula = document.getElementById("Cedula").value;
    let Correo = document.getElementById("Correo").value;
    let Edad = document.getElementById("Edad").value;

    if (nombre == ""){

    alert("debe ingresar su nombre");
}
    else if (Cedula == ""){

    alert("debe ingresar su Cedula");
    }
    else if (Correo == ""){

    alert("debe ingresar su Correo");
    }
    else if (Edad == ""){

    alert("debe ingresar su Edad");
    }
    else 
{
    alert("Bienvenido " + "" + nombre +
        "\nCedula:" + Cedula + "\nCorreo:" + Correo + "\nEdad:" + Edad);

}

if (Edad>18){
            
    alert("Es mayor de edad");
}
else if (Edad < 18){

    alert("Debe ser mayor de edad");

    }
}
