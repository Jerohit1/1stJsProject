/*const display = document.getElementById("input");
const ac = document.getElementById("ac");
const buttons = document.querySelectorAll(".btn");
const equal = document.getElementById("equal");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (btn.id === "ac" || btn.id === "equal") return;

        display.value += btn.textContent;
    });    
});

function acbtn () {
    display.value = "";
}

function calculation () {
    try {
    display.value = eval(display.value);
    }
    catch (error) {
        display.value = "Error";
    }
}

equal.addEventListener("click", calculation);

ac.addEventListener("click", acbtn);*/