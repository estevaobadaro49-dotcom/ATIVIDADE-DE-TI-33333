let financas  = prompt ("DIGA QUANTO DINHEIRO ARRECADOU ")

let gastos = prompt (" DIGA QUANTO VOCÊ GASTOU")

if ( financas > gastos){

    alert (" PARABÉNS, VOCÊ TEVE LUCRO")
}
else if ( financas == gastos ){
    alert ("SEUS GASTOS FORAM IGUAIS AO VALOR ARRECADADO ")
} 

else {
    alert (" VOCÊ TEVE PREJUÍZO ESSE MÊS, MAIS SORTE NO MÊS QUE VEM.")
}
financas = parseFloat
gastos = parseFloat