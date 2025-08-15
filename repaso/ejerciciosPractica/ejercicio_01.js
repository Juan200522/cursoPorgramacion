
function cualEsMayor(a,b) {
    if (a > b) {
        return a;
    }else if(a === b){
        return "El valor de a es igual al valor de b";
    }
    else{
        return b;
    }
}

let mayor = cualEsMayor(15,15)

console.log(mayor);
