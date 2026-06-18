let medida1 = parseFloat (prompt ("informe o valor da primeira medida"))
let medida2 = parseFloat (prompt ("informe o valor da segunda medida"))
let medida3 = parseFloat (prompt ("informe o valor da terceira medida"))


if (medida1 === medida2 && medida2 === medida3){
    alert ("seu triangulo é um equilátero")
}

else if ( medida1 === medida2 ){
    alert ("seu triangulo é um isósceles")

}

else {
    alert (" seu trinagulo é um escaleno")
}