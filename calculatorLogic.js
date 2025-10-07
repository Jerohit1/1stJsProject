const inputField = document.getElementById("input");
const buttons = document.querySelectorAll(".btn");
const ac = document.getElementById("ac");
const equal = document.getElementById("equal");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (btn.id === "ac" || btn.id === "equal") return;

        inputField.value += btn.textContent;
    });

});
function acbtn () {
    inputField.value = "";
}

function calculation () {
    try {
    inputField.value = eval(inputField.value);
    }
    catch (error) {
        inputField.value = "Error";
    }
}

equal.addEventListener("click", calculation);

ac.addEventListener("click", acbtn);