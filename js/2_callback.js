const formCallback = document.getElementById("formCallback");
const inputPrecio = document.getElementById("precio");
const inputDescuento = document.getElementById("descuento");
const resultadoCallback = document.getElementById("resultadoCallback");

function calcularTotalConDescuento(precio,descuento, callback){
    setTimeout(() => {
        const precioNum = Number(precio);
        const descuentoNum = Number (descuento);

        if(!precioNum || precioNum <=0){
            //3.Aqui se llama a "callback": primer argumento = mensaje de error, segundo = null(sin datos)
            callback("El precio debe ser mayor que 0.", null);
            return;
        }
        if (descuentoNum < 0 || descuentoNum >100){
            //3. Aqui se llama a "callback" reportando el error de descuento
            callback("El descuento debe estar entre 0 y 100%.", null);
            return
        }
        const ahorro = (precioNum* descuentoNum) / 100;
        const total = precioNum - ahorro;

        //3. Aqui se llama a "callback" cuando todo salió bien:
        // Convensión }"error-firt callback": primer parámetro  = null(sin error), segundo = objeto con datos
        callback(null,{precioOriginal: precioNum, descuento: descuentoNum, total});
        
        
    },1000);
}
formCallback.addEventListener("submit", (event)=>{
    event.preventDefault();

    resultadoCallback.innerHTML = "<p style = 'color: gray';> Calculando...</p>"
    //Llamamos a CalcularTotalConDescuento y le pasamos los 3 argumentos:
    calcularTotalConDescuento(
        inputPrecio.value, //1, este valor llena el parámetro "precio".
        inputDescuento.value, //2, Este valor llena el parametro "descuento".
        (error, datos)=>{ //3, Esta funcion flecha llena el parametro "callback"
            if(error){
                resultadoCallback.innerHTML = `<p  style= 'color: red;'> ${error} </p>`;
                return;
            }
            resultadoCallback.innerHTML= `
                <p style  = 'color: green;'>
                Precio: $${ datos.precioOriginal} | Descuento: ${datos.descuento}% | <strong>Total: $${datos.total}</strong>
                </p>
            `;
        }
    );
});