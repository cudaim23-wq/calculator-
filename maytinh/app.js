const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const text = button.textContent;
        if (text === "C") {
            display.innerText ="0";
        } else if (text === "=") {
            display.innerText = eval(display.innerText);
        } else {
            if (display.innerText === "0") {
                display.innerText = text;
            } else {
                display.innerText += text;
            }
        }
    });
});