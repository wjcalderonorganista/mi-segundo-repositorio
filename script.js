document.addEventListener("DOMContentLoaded", function () {

    const formulario = document.getElementById("tarifaForm");
    const resultado = document.getElementById("valor-tarifa");
    const tarjeta = document.getElementById("card-tarifa");
    const botonWhatsapp = document.getElementById("btn-whatsapp");

    let totalCalculado = 0; 
    let servicioSeleccionado = "";
    let pesoIngresado = 0;
    let distanciaIngresada = 0;

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        // obtener valores
        servicioSeleccionado = document.getElementById("servicio").value;
        pesoIngresado = parseFloat(document.getElementById("peso").value);
        distanciaIngresada = parseFloat(document.getElementById("distancia").value);

        // validar
        if (!servicioSeleccionado || isNaN(pesoIngresado) || pesoIngresado <= 0 || 
            isNaN(distanciaIngresada) || distanciaIngresada <= 0) {

            resultado.textContent = "Por favor complete todos los campos correctamente.";
            tarjeta.classList.remove("oculto");
            return;
        }

        // tarifas base por servicio
        const tarifasBase = {
            "express": 30000,
            "estandar": 18000,
            "economico": 15000
        };

        // adicional por peso
        let adicionalPeso = 0;

        if (pesoIngresado <= 1) adicionalPeso = 0;
        else if (pesoIngresado <= 5) adicionalPeso = 2000;
        else if (pesoIngresado <= 10) adicionalPeso = 4000;
        else adicionalPeso = 6000;

        // costo por distancia (ejemplo: 1000 por km)
        const costoDistancia = distanciaIngresada * 1000;

        // total
        totalCalculado = tarifasBase[servicioSeleccionado] + adicionalPeso + costoDistancia;

        // mostrar resultado
        resultado.textContent = `La tarifa estimada es: $${totalCalculado.toLocaleString()}`;

        // mostrar tarjeta
        tarjeta.classList.remove("oculto");
        tarjeta.classList.add("visible");
    });

    // ---------- ENVÍO A WHATSAPP ----------
    botonWhatsapp.addEventListener("click", function () {

        if (!totalCalculado) {
            alert("Primero calcule la tarifa.");
            return;
        }

        const mensaje = `Hola, deseo solicitar una cotización.\n\n` +
            `🛵 *Servicio:* ${servicioSeleccionado}\n` +
            `⚖️ *Peso:* ${pesoIngresado} kg\n` +
            `📍 *Distancia:* ${distanciaIngresada} km\n\n` +
            `💰 *Tarifa estimada:* $${totalCalculado.toLocaleString()}\n\n` +
            `¿Me puedes brindar más información?`;

        const numeroEmpresa = "573001112233"; // ← coloca tu número con indicativo 57
        const url = `https://wa.me/${numeroEmpresa}?text=${encodeURIComponent(mensaje)}`;

        window.open(url, "_blank");
    });

});

