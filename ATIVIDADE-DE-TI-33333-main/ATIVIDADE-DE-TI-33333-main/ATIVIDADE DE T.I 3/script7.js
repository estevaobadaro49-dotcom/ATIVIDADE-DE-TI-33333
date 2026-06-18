let ganho = parseFloat (prompt (" quanto você ganhou?"))

let gasto = parseFloat (prompt ("quanto você gastou?"))

if (ganho > gasto){
    alert ("você teve lucro!")
}
else if (ganho === gasto ){
    alert ("você teve empate")
}
else {
    alert ("você teve prejuizo!")
}