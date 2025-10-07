// const {readFile,writeFile} = require('fs');
// // ==================== how to read file

// readFile('./content/first.txt', 'utf8', (err, result)=>{
//     if(err){
//         console.log('read file error'); 
//         return;
//     }
//     console.log(result);
    
// }); 
const http = require('http');
const server = http.createServer((req,res)=>{
    // console.log(req);
    if(req.url === '/'){
        res.end('Welcome to our home page');
        return;
    }
    if(req.url === '/about'){
        res.end('Here is our short history');
        return;
    }
    // res.write('Welcome to our home page');
    res.end(`
        <h1>Oops!</h1>
        <p>We can't seem to find the page you are looking for</p>
        <a href="/">back home</a>
    `);
});
server.listen(5000);