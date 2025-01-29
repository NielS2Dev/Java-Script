let num = document.querySelector('input#fnum')
let lista = document.querySelector('select#flista')
var res = document.querySelector('div#res')
let valores = []

function isNumero(n){
    if (Number(n) >= 1 && Number(n) <= 100){
        return true
    } else {
        return false
    }
}

function inLista(n, l){
    if (l.indexOf(n) != -1){  // Verifique se o número já está na lista
        return true
    } else {
        return false
    }
}

function adicionar(){
    let numero = Number(num.value)  // Converta o valor para número
    
    if (isNumero(numero) && !inLista(numero, valores)) {
        valores.push(numero)  // Adiciona o número ao array "valores"
        let item = document.createElement('option')  // Cria uma nova opção na lista
        item.text = `Valor ${numero} adicionado`
        lista.appendChild(item)  // Adiciona a nova opção à lista
        res.innerHTML = '' // serve para limpar em casos quando 
        // após finalizar adicionar mais outro número ae limpa aquela mensagem
        // lá em baixo
    } else {
        window.alert('Valor inválido ou já encontrado na lista')
    }

    num.value = ''  // Limpa o campo de input após adicionar
    num.focus()  // Foca novamente no campo de input
}


function finalizar() {
    if (valores.length === 0) {
        window.alert('Adicione valores antes de finalizar.')
    } else {
        let tot = valores.length
        
        let maior = valores[0]
        let menor = valores[0]

        // isso aqui vai analisar valor um por um e vai determinado se um valor é maior ou menor e substituindo na na array
        // array é um laço de percurso ou 
        /* é uma estrutura de dados que pode armazenar vários valores em uma única variável. */
        let soma = 0
        let media = 0

        for(let pos in valores) {
            soma += valores[pos]
            if (valores[pos] > maior)
                maior = valores[pos]
            if (valores[pos] < menor)
                menor = valores[pos]
        }
        media = soma / tot

        res.innerHTML = ``
        res.innerHTML += `<p>Ao todo, temos ${tot} números cadastros. </p>`
        res.innerHTML += `<p>O Maior valor informado foi ${maior}</p>`
        res.innerHTML += `<p>O Menor valor informado foi ${menor}</p>`
        res.innerHTML += `<p>Somando todos os valores temos ${soma}</p>`
        res.innerHTML += `<p>A Média dos valores digitados é ${media}</p>`
    }
    
    
}
