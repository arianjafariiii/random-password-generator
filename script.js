const generateBtn = document.getElementById("generate-btn");
const display= document.getElementById("display");
const copy = document.querySelector(".input-container img")

const length= 12;
const generatePassword = () => {
    let password = "";
    const numbers= "0123456789";
    const capitals= "QWERTYUIOPLKJHGFDSAZXCVBNM";
    const chars= "qwertyuiopasdfghjklmnbvcxz";
    const symbol= ">/';@#$%^&*";
    const all = numbers + capitals + chars + symbol;
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += capitals[Math.floor(Math.random() * capitals.length)];
    password += chars[Math.floor(Math.random() * chars.length)];
    password += symbol[Math.floor(Math.random() * symbol.length)];

    while(password.length < length) {
        password  += all[Math.floor(Math.random() * all.length)];
    }
    display.value = password;
}

const copyPassword = () => {
    display.select();
    document.execCommand("copy");
}


generateBtn.addEventListener("click", generatePassword);
copy.addEventListener("click", copyPassword)

