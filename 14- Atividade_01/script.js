function carregar() {
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('imagem')
    var data = new Date()
    var hora =  data.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`

    if (hora >= 0 && hora < 12){
        // BOM DIA
        img.src = 'pictures_small/dia.png'
        document.body.style.background = '#82B7EB'
    } else if (hora >= 12 && hora < 18) {
        // BOA TARDE
        img.src = 'pictures_small/tarde.png'
        document.body.style.background = '#FE9924'
    } else{
        // BOA NOITE
        img.src = 'pictures_small/noite.png'
        document.body.style.background = '#6A517D'
    }
}

function enviarHora() {
    var horaInput = window.document.getElementById('hora').value;
}
