const http=require('http');const https=require('https');
const targets=[['sg节点','https://sg.karyi.ccwu.cc/'],['bk节点','https://bk.karyi.ccwu.cc/'],['vmess隧道','https://vmess.karyi.ccwu.cc/'],['知识库','https://kb.52ky.eu.cc/'],['RAGFlow','https://rag.52ky.eu.cc/'],['WebDAV','https://dav.52ky.eu.cc/'],['中枢','https://hub.cannt.cyou/health'],['NewAPI','https://myapi-sg.fly.dev/']];
let state={checked:null,results:[]};
function probe(url){return new Promise(r=>{const req=https.get(url,{timeout:10000},res=>{res.resume();r(res.statusCode)});req.on('timeout',()=>{req.destroy();r(0)});req.on('error',()=>r(0));});}
async function check(){const out=[];for(const[n,u]of targets){const c=await probe(u);out.push({name:n,url:u,code:c,ok:c>0&&c<530});}state={checked:new Date().toISOString(),results:out};}
check();setInterval(check,5*60*1000);
const port=process.env.PORT||3000;
http.createServer((req,res)=>{if(req.url==='/json'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify(state));}const rows=state.results.map(r=>'<tr><td>'+r.name+'</td><td>'+(r.ok?'OK':'DOWN')+'</td><td>'+(r.code||'timeout')+'</td></tr>').join('');res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end('<h2>Sentinel</h2><p>Last check: '+(state.checked||'running')+'</p><table border=1 cellspacing=0 cellpadding=6>'+rows+'</table>');}).listen(port,'0.0.0.0');
