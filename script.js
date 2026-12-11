
$(document).ready(function () {

    let expression = "";

    // Number and operator buttons
    $("button[data-value]").click(function () {

        let value = $(this).data("value");

        expression += value;

        $("#display").val(expression);

    });

    // Clear button
    $("#clear").click(function () {

        expression = "";
        $("#display").val("0");

    });

    // Delete button
    $("#delete").click(function () {

        expression = expression.slice(0, -1);

        $("#display").val(expression || "0");

    });

    // Equal button
    $("#equal").click(function () {

        try {

            if (!expression || !/^[0-9+\-*/. ]+$/.test(expression)) {
                throw new Error("Invalid expression");
            }

            let result = Function(
                '"use strict"; return (' + expression + ')'
            )();

            if (!Number.isFinite(result)) {
                throw new Error("Invalid result");
            }

            expression = String(result);

            $("#display").val(expression);

        } catch (error) {

            $("#display").val("Error");
            expression = "";

        }

    });

});
