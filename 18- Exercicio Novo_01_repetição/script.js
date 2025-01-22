function contar(){
    // var e let entre aspas são iguais tem a até a diferença
    // de escopo, no entanto deixo pra estudar isso depois.
    let ini = window.document.getElementById('txti')
    var fim = window.document.getElementById('txtf')
    let passo = window.document.querySelector('input#txtp')

    let resultado = window.document.getElementById('resultado')

    if (ini.value.length == 0 || fim.value.length == 0 || passo.value.length == 0) {
        window.alert('ERRO! Faltam dados!')
        resultado.innerHTML = `Impossível contar!!`
    } else {
        resultado.innerHTML =  `Contando ...`
        let i = Number(ini.value)
        let f = Number(fim.value)
        let p = Number(passo.value)

        if (p <= 0) {
            window.alert(`Passo Inválido! Considerando PASSO 1`)
            p = 1
            /* 
            fazendo isso pq se deixar sem essa modificação o passo 0, o navegador trava! 
            */
        }

        if (i < f) {
            for (var contador = i; contador <= f; contador += p) {
                resultado.innerHTML += `${contador} \u{1F449}`
            }
        }else {
            for (var contador = i; contador >= f; contador -= p){
                resultado.innerHTML += `${contador} \u{1F448}`
            }
        }
        }
        
    }
