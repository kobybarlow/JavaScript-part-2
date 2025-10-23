
function isStrongPassword(password) {
    if (password.length < 8) return false;      // check for length

    if (password.toLowerCase().includes("password")) return false;      //check for capitalization
    
    if (!/[A-Z]/.test(password)) return false;

    return true;
}

console.log(isStrongPassword("Qwerty"));
console.log(isStrongPassword("passwordQwerty"));
console.log(isStrongPassword("qwerty123"));
console.log(isStrongPassword(Qwerty123));