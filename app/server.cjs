const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = {'/':'index.html','/index.html':'index.html','/app.js':'app.js','/styles.css':'styles.css'};
http.createServer(function(req,res){
 const pathname = new URL(req.url,'http://localhost').pathname;
 const file = files[pathname];
 if(!file){res.writeHead(404);res.end('Not found');return;}
 res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');
 res.setHeader('Cache-Control','no-store');
 fs.createReadStream(path.join(__dirname,file)).pipe(res);
}).listen(3000,'127.0.0.1',function(){console.log('Ecommerce QA Lab: http://localhost:3000');});
