let num = [200, 100, 300, 400, 500]

num.push(450)
num.sort()
/* 
console.log(num)
console.log(`Nosso vetor tem ${num.length} posições.`)
console.log(`O Primeiro valor do vetor é ${num[0]}`) 
*/


for(let pos = 0; pos < num.length; pos++){
    console.log(`A posição ${pos} tem o valor: ${num[pos]}`)
}