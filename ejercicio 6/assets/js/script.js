$(document).ready(function () {
    // evento click para agregar elementos a la lista
    $("#agregar").click(() => {
        let texto = $("#input").val();

        if (texto === "") {
            alert("Debes escribir algo primero");
        } else {
            $("#lista").append("<li>" + texto + "</li>");
            $("#input").val("");
        }
    });

    // Cambia el color de texto de los elementos de la lista
    $("#lista li").css("color", "green");

    // evento que oculta la lista con el btn ocultarLista
    $("#ocultarLista").click(function () {
        $("#lista").toggle();

        // llamo al btn ocultarLista con this
        if ($(this).text() === "Ocultar lista") {
            $(this).text("Mostrar lista");
        } else {
            $(this).text("Ocultar lista");
        }
    });
});