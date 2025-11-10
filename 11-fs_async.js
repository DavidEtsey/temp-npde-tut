const {readFile,writeFile}=require ('fs')

console.log("Start");
readFile('content/subfolder/first.txt','utf-8',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    const first=result;
    readFile('content/subfolder/test.txt','utf-8',(err,result)=>{
        
        if(err){
            console.log(err);
            return;
        }
        const second=result;
    
        writeFile('content/subfolder/result-async.txt',
            `Hello there this is the result: ${first} ${second}`,
            ()=>{
                if(err){
                    console.log(err);
                    result; 
                }
            }
        )
        console.log('Done with this task');
    })
})
console.log('Starting next task');
