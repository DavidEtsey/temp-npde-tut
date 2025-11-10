const {readFileSync,writeFileSync}=require ('fs')
console.log("Start");

const first=readFileSync('content/subfolder/first.txt', 'utf8')
const second=readFileSync('content/subfolder/test.txt', 'utf8')


writeFileSync('content/subfolder/results.txt',
    `Hello there this is the result: ${first} ${second}`,
)

console.log("Done with this task");
console.log("Starting a new task");
