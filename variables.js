//Login
function login(){
    event.preventDefault();
    const email = $("#email").val(); //antiguo: const email = document.getElementById("email").value;
    const password = $("#password").val();   // antiguo: const password = document.getElementById("password").value;
    //aplicación de if
        if (email === "zxc" && password === "0"){
            alert("Usuario correcto, redirigiendo");
            localStorage.setItem("usuario", email);
            window.location.href = "menu.html";
        } 
        else {
            alert("Usuario o contraseña invalido.");
        }
    };

function CerrarSesion() {
    localStorage.clear();
    window.location.href = "login.html"
}

//Botones de Menú que redireccionan
function deposit(){
    event.preventDefault();
    alert("Redirigiendo a Depositar");
    window.location.href = "deposit.html";
};

function sendmoney(){
    event.preventDefault();
    alert("Redirigiendo a Enviar Dinero");
    window.location.href = "sendmoney.html";
};

function transactions(){
    event.preventDefault();
    alert("Redirigiendo a Últimos Movimientos");
    window.location.href = "transactions.html";
};

function DepositBoton(){
    const Monto = parseInt($("#DepositarMonto").val()); //const monto = parseInt( document.getElementById("DepositarMonto").value);
    let MiSaldo = parseInt(localStorage.getItem("SaldoCliente")); //definir Variable Mi Saldo
    MiSaldo = MiSaldo + Monto; //MiSaldo ahora es MiSaldo + Monto
    localStorage.setItem("SaldoCliente", MiSaldo); //defino en LocalStorage MiSaldo nuevo
    alert("Se ha depositado un total de $" + Monto + ". Redirigiendo a Menú Principal");

    window.location.href = "menu.html";
    }

function NuevoContactoAbrir() { 
    $("#FormularioEmergente").show(); //document.getElementById("FormularioEmergente").style.display = "block"; 
  } //mostrar

function GuardarContacto() {
    let ContactoTransferir = $("#ContactoTransferir .ContactoNombre").text(); //document.getElementById("ContactoTransferir .ContactoNombre").innerText;
    alert( ContactoTransferir + " ha sido agregado a sus contactos con éxito") //defino variable para ocupar en alerta con document.getElementById
    $("#FormularioEmergente").hide(); //document.getElementById("FormularioEmergente").style.display = "none";

}
  function CerrarFormulario() { 
    $("#FormularioEmergente").hide(); //document.getElementById("FormularioEmergente").style.display = "none"; 
  } //ocultar

  function EnviarDinero () {
    let ContactoTransferir = $("#ContactoTransferir .ContactoNombre").text(); //document.getElementById("ContactoTransferir .ContactoNombre").innerText;
    alert( ContactoTransferir + " seleccionado, redirigiendo a Transferencias") 
    window.location.href = "deposit.html";
  }
