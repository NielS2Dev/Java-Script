var agora = new Date()
var diaSem = agora.getDay()

/* 
0-  Domingo
1-  Segunda
2-  terça
3-  quarta
4-  quinta
5-  sabado 
*/

console.log(diaSem)

switch(diaSem) {
    case 0:
        console.log('Domingo');
        break;
    case 1:
        console.log('Segunda-feira');
        break;
    case 2:
        console.log('Terça-feira');
        break;
    case 3:
        console.log('Quarta-feira');
        break;
    case 4:
        console.log('Quinta-feira');
        break;
    case 5:
        console.log('Sexta-feira');
        break;
    case 6:
        console.log('Sábado');
        break;
    default:
        console.log('[ERRO!!] Dia inválido');
        break; 
        // é opcional, mas é bom também por o break no defaltu
}
