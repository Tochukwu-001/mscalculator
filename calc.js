const buttons = document.querySelectorAll("button");
const display = document.getElementById("display");

let expression = "";
 //loop thru all btns and add click events
 buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        //clear (C) btn
        if (value === "C") {
          expression = "";
          display.value = "0";  
        }
        // Delete (DEL) btn
        else if (value ==="DEL") {
            expression = expression.slice(0, -1);
            display.value = expression || "0";
        }
        // Equal (=) btn
        else if (value === "=") {
           try {
            const result = eval(expression); // Eg; eval("2+3*5") = 17

            display.value = result; // display result & update expression
            expression = result.toString();
           } catch (error) {
            // In cases of invalid expressions eg; "5++"
            display.value = "Error";
            expression = "";
           }
        }
        else {
            const lastChar = expression[expression.length - 1];
            const operators = ["+", "-", "*", "/", "."];
            if (operators.includes(value) && operators.includes(lastChar)) return;

            expression += value;
            display.value = expression;
        }
      });
     });