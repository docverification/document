document.addEventListener("DOMContentLoaded", function () {


    // ==========================================
    // ELEMENTOS
    // ==========================================

    const codigoInput =
        document.getElementById("codigo");

    const btnVerificar =
        document.getElementById("btnVerificar");

    const resultado =
        document.getElementById("resultado");

    const error =
        document.getElementById("error");

    const textoError =
        document.getElementById("textoError");

    const codigoMostrado =
        document.getElementById("codigoMostrado");


    // ==========================================
    // MODAL
    // ==========================================

    const modal =
        document.getElementById("modal");

    const cerrarModal =
        document.getElementById("cerrarModal");

    const imagenModal =
        document.getElementById("imagenModal");

    const tituloModal =
        document.getElementById("tituloModal");

    const imprimirModal =
        document.getElementById("imprimirModal");

    const descargarModal =
        document.getElementById("descargarModal");


    // ==========================================
    // CÓDIGO DE DEMOSTRACIÓN
    // ==========================================

    const CODIGO_VALIDO = "eayg2010";


    // ==========================================
    // VERIFICAR
    // ==========================================

    function verificarDocumento() {


        const codigo =
            codigoInput.value
                .trim()
                .toLowerCase();


        // Ocultar mensajes

        resultado.classList.add("oculto");

        error.classList.add("oculto");


        // Campo vacío

        if (codigo === "") {

            mostrarError(
                "Debe ingresar un código de verificación."
            );

            return;

        }


        // Código correcto

        if (codigo === CODIGO_VALIDO) {


            codigoMostrado.textContent =
                codigo;


            resultado.classList.remove(
                "oculto"
            );


            setTimeout(function () {

                resultado.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }, 100);


        } else {


            mostrarError(
                "El código ingresado no corresponde al registro disponible en esta demostración."
            );


        }

    }


    // ==========================================
    // ERROR
    // ==========================================

    function mostrarError(mensaje) {

        textoError.textContent =
            mensaje;

        error.classList.remove(
            "oculto"
        );

    }


    // ==========================================
    // BOTÓN VERIFICAR
    // ==========================================

    btnVerificar.addEventListener(
        "click",
        verificarDocumento
    );


    // ==========================================
    // ENTER
    // ==========================================

    codigoInput.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {

                verificarDocumento();

            }

        }
    );


    // ==========================================
    // BOTONES "VER"
    // ==========================================

    const botonesVer =
        document.querySelectorAll(
            ".btn-accion.ver"
        );


    botonesVer.forEach(function (boton) {


        boton.addEventListener(
            "click",
            function () {


                const archivo =
                    boton.dataset.documento;


                abrirModal(archivo);


            }
        );


    });


    // ==========================================
    // ABRIR MODAL
    // ==========================================

    function abrirModal(archivo) {


        imagenModal.src =
            archivo;


        descargarModal.href =
            archivo;


        descargarModal.download =
            archivo;


        if (
            archivo.toLowerCase()
                .includes("acta")
        ) {

            tituloModal.textContent =
                "Acta Académica";

        } else {

            tituloModal.textContent =
                "Diploma Académico";

        }


        modal.classList.remove(
            "oculto"
        );


        document.body.style.overflow =
            "hidden";


    }


    // ==========================================
    // CERRAR MODAL
    // ==========================================

    function cerrarVentana() {

        modal.classList.add(
            "oculto"
        );

        document.body.style.overflow =
            "";

    }


    cerrarModal.addEventListener(
        "click",
        cerrarVentana
    );


    // ==========================================
    // CERRAR AL HACER CLICK FUERA
    // ==========================================

    modal.addEventListener(
        "click",
        function (event) {

            if (
                event.target === modal
            ) {

                cerrarVentana();

            }

        }
    );


    // ==========================================
    // ESC PARA CERRAR
    // ==========================================

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                !modal.classList.contains("oculto")
            ) {

                cerrarVentana();

            }

        }
    );


    // ==========================================
    // IMPRIMIR DESDE MODAL
    // ==========================================

    imprimirModal.addEventListener(
        "click",
        function () {

            imprimirImagen(
                imagenModal.src
            );

        }
    );


    // ==========================================
    // BOTONES DE IMPRIMIR DE CADA DOCUMENTO
    // ==========================================

    const botonesImprimir =
        document.querySelectorAll(
            ".btn-accion.imprimir"
        );


    botonesImprimir.forEach(
        function (boton) {


            boton.addEventListener(
                "click",
                function () {


                    const archivo =
                        boton.dataset.documento;


                    imprimirImagen(
                        archivo
                    );


                }
            );


        }
    );


    // ==========================================
    // FUNCIÓN DE IMPRESIÓN
    // ==========================================

    function imprimirImagen(archivo) {


        const ventana =
            window.open(
                "",
                "_blank",
                "width=900,height=700"
            );


        if (!ventana) {

            alert(
                "El navegador bloqueó la ventana de impresión. Permita las ventanas emergentes."
            );

            return;

        }


        ventana.document.write(`

            <!DOCTYPE html>

            <html lang="es">

            <head>

                <title>
                    Imprimir documento
                </title>

                <style>

                    * {
                        box-sizing: border-box;
                    }

                    html,
                    body {
                        margin: 0;
                        padding: 0;
                        background: white;
                        text-align: center;
                    }

                    img {
                        max-width: 100%;
                        max-height: 95vh;
                        object-fit: contain;
                    }

                    @media print {

                        body {
                            margin: 0;
                        }

                        img {
                            width: 100%;
                            max-height: none;
                        }

                    }

                </style>

            </head>

            <body>

                <img
                    src="${archivo}"
                    onload="window.print()"
                >

            </body>

            </html>

        `);


        ventana.document.close();

    }

});