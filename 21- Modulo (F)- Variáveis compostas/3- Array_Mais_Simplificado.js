let num = [200, 100, 300, 400, 500]

num.push(450)
num.sort()


// para cada posição dentro de num    in = dentro ou em
for (let pos in num) {
    console.log(`A Posição ${pos} possui o valor ${num[pos]}`)
    // isso só funciona para array e objetos, que na verdade
    // array e objetos são as mesma coisa já que array é um objeto
}

/* 
for(let pos = 0; pos < num.length; pos++){
    console.log(`A posição ${pos} tem o valor: ${num[pos]}`)
} */