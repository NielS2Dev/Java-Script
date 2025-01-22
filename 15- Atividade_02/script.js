function verificar(){
    var data_atual = new Date()
    var ano_atual = data_atual.getFullYear()
    var formulario_ano = window.document.getElementById('txtano')
    var resultado = window.document.querySelector('div#resultado')
    
    if (formulario_ano.value.length == 0 || Number(formulario_ano.value) > ano_atual) {
        window.alert('[ERRO!] Verifique  os dados novamente!')
        /* formulario_ano.value.length == 0 ou seja se formulario estiver vazio ou se for maior que o ano atual retornará  esse erro... */
    } else {    
        var fsex = window.document.getElementsByName('radsex')
        var idade = ano_atual - Number(formulario_ano.value)
        var gênero = ''

        var img = window.document.createElement('img')
        img.setAttribute('id', 'foto') //Criando o id "foto" para a img


        if (fsex[0].checked) {
            gênero = 'Homem'
            if (idade >= 0 && idade < 18) {
                // criança
                img.setAttribute('src', 'feitos/crianca_menino.png')
            } else if (idade < 24) {
                // jovem
                img.setAttribute('src', 'feitos/jovem_homem.png')
            } else if (idade < 50){
                // adulto
                img.setAttribute('src', 'feitos/adulto_homem.png')
            } else {
                // idoso
                img.setAttribute('src', 'feitos/idoso_homem.png')
            }
        } else if (fsex[1].checked) {
            // poderia só usar o else ;-;
            gênero = 'Mulher'
            if (idade >= 0 && idade < 18) {
                // criança
                img.setAttribute('src', 'feitos/crianca_menina.png')
            } else if (idade < 24) {
                // jovem
                img.setAttribute('src', 'feitos/jovem_mulher.png')
            } else if (idade < 50){
                // adulto
                img.setAttribute('src', 'feitos/adulta_mulher.png')
            } else {
                // idoso
                img.setAttribute('src', 'feitos/idoso_mulher.png')
            }
        }

        resultado.style.textAlign = 'center'
        // alinhando
        resultado.innerHTML = `Detectamos ${gênero} com ${idade} anos`
        resultado.appendChild(img)
    }
}