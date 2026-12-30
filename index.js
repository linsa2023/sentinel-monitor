const http=require('http');const https=require('https');
const targets=[['sg节点','https://sg.karyi.ccwu.cc/'],['bk节点','https://bk.karyi.ccwu.cc/'],['vmess隧道','https://vmess.karyi.ccwu.cc/'],['weeny应用','https://finode-9xw4.onweeny.com/'],['wn隧道','https://wn.karyi.ccwu.cc/'],['hax应用','https://hax.karyi.ccwu.cc/']];
let state={checked:null,results:[]};
function probe(url){return new Promise(r=>{const req=https.get(url,{timeout:10000},res=>{res.resume();r(res.statusCode)});req.on('timeout',()=>{req.destroy();r(0)});req.on('error',()=>r(0))})}
async function check(){const out=[];for(const [n,u] of targets){const c=await probe(u);out.push({name:n,url:u,status:c,ok:c>0&&c<500,time:new Date().toISOString()})}state={checked:new Date().toISOString(),results:out};console.log(JSON.stringify(state))}
check();setInterval(check,5*60*1000);
const port=process.env.PORT||3000;
http.createServer((req,res)=>{if(req.url==='/json'){res.writeHead(200,{'Content-Type':'application/json'});res.end(JSON.stringify(state,null,2))}else{res.writeHead(200,{'Content-Type':'text/html;charset=utf-8'});let h='<h1>Sentinel Monitor</h1><p>Last check: '+(state.checked||'-')+'</p><ul>';for(const r of state.results)h+='<li>'+(r.ok?'✅':'❌')+' '+r.name+' '+r.status+' '+r.url+'</li>';res.end(h+'</ul>')}}).listen(port,()=>console.log('listening',port));
