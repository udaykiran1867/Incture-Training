const math = require("mathjs");
function sqrtExpression(exp, vari, val) {
    if (vari.length !== val.length) {
        return -1;
    }
    let scope = {};
    for (let i = 0; i < vari.length; i++) {
        scope[vari[i]] = val[i];
    }  
    let result = math.evaluate(exp, scope);
    if (result < 0) {
        return -1;
    }
    return result;
}

let vari = ["a", "b", "c"];
let exp = "sqrt(a-b)+c";
let val = [9, 4, 3];
console.log(sqrtExpression(exp, vari, val));

vari = ["m", "n"];
exp = "sqrt(m)+sqrt(n)";
val = [16,9];
console.log(sqrtExpression(exp, vari, val));

vari = ["x","y","z"];
exp = "sqrt(x*y)-z";
val = [16,9];
console.log(sqrtExpression(exp, vari, val));



