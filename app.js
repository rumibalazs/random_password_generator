const pswInput = document.getElementById("psw");
const generate = document.getElementById("generate");
const copy = document.getElementById("copy");
const pswLenghtSelect = document.getElementById("pswlength");
const lcCheck = document.getElementById("lc");
const ucCheck = document.getElementById("uc");
const nCheck = document.getElementById("n");
const sCheck = document.getElementById("s");



function generatePsw(length, iLowercase, iUppercase, iNumbers, iSymbols)
{
    const lowrecaseChars = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseCHars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbersChars = "0123456789"; 
    const symbolsChars = "#&@!=;:+-";

    let allowedChars = "";
    let psw = "";

    allowedChars += iLowercase ? lowrecaseChars : "";
    allowedChars += iUppercase ? uppercaseCHars : "";
    allowedChars += iNumbers ? numbersChars : "";
    allowedChars += iSymbols ? symbolsChars : "";

    if (length <= 0)
    {
        return 'Password lenght must be at least 1';        
    }
    if (allowedChars.length === 0)
    {
        return 'At least 1 set of character needs to be selected';        
    }

    for (let i = 0; i < length; i++) 
    {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        psw += allowedChars[randomIndex];        
    }

    return psw;
};

generate.addEventListener('click', function(e) 
{
    e.preventDefault();
    
    const length = parseInt(pswLenghtSelect.value);
    const iLowercase = lcCheck.checked;
    const iUppercase = ucCheck.checked;
    const iNumbers = nCheck.checked;
    const iSymbols = sCheck.checked;

    if (!length || isNaN(length)) 
    {
        alert("Kérlek válaszd ki a jelszó hosszát!");
        return;
    }
    else if(!lcCheck.checked && !ucCheck.checked && !nCheck.checked && !sCheck.checked)
    {
        alert("Kérlek válaszd ki, hogy mik szerepeljenek a jelszavadban!");
        return;
    }

    const psw = generatePsw(length, iLowercase, iUppercase, iNumbers, iSymbols);

    pswInput.value = psw;
});

copy.addEventListener('click', function()
{
    if (pswInput.value) 
    {
        pswInput.select();
        document.execCommand('copy');
        alert("Jelszó vágólapra másolva!");    
    } 
    else 
    {
        alert("Nincs még jelszó generálva")
    }
});