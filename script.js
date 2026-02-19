function calcular(){
    n1 = document.getElementById('primeironumero')
    contagem = document.getElementById('contagem')
    tabuada = document.getElementById('tabuada')

    numero = Number(n1.value)
    limite = Number(tabuada.value)
    contagem.innerHTML = 'calculando: '
    alpha = numero * limite
    multiplicador = 1

    while( multiplicador <= limite){
        contagem.innerHTML += (numero + ' x ' + multiplicador + ' = ' + numero * multiplicador + '<br>')
        multiplicador ++
    }

}