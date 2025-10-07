const {readFileSync, writeFileSync} = require('fs');

const first = readFileSync('./content/first.txt', 'utf8');
const second = readFileSync('./content/second.txt', 'utf8');

console.log(first, second);
writeFileSync('./content/result-first-second.txt', `this is result : ${first}, ${second}`,{flag: 'a'})
