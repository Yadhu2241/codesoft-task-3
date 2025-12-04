let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");

let expression = "";

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.textContent;

        if (value === "C") {
            expression = "";
            display.value = "";
        } 
        else if (value === "=") {
            try {
                display.value = eval(expression); 
                expression = display.value;       
            } catch (error) {
                display.value = "Error";
            }
        } 
        else {
            expression += value;
            display.value = expression;
        }
    });
});