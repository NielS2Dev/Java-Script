var idade = 17

console.log(`Você tem ${idade} anos`)

if (idade < 16) {
    console.log('Logo, você Não vota')
} else if (idade < 18 || idade > 65) {
    console.log('Logo, seu é Voto Opcional')
} else {
    console.log('Logo, seu Voto é obrigatório')
} 
