const ALLOWED = new Set(["https://ojorgesantos.github.io","https://divulgacearavagas.wordpress.com"]);
function cors(origin:string|null){const allowed=origin&&ALLOWED.has(origin)?origin:"https://ojorgesantos.github.io";return {"Access-Control-Allow-Origin":allowed,"Access-Control-Allow-Methods":"GET, POST, OPTIONS","Access-Control-Allow-Headers":"content-type, apikey, authorization","Vary":"Origin"};}
Deno.serve((req:Request)=>{
 const origin=req.headers.get("origin");
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors(origin)});
 if(origin&&!ALLOWED.has(origin))return new Response(JSON.stringify({error:"Origem não autorizada."}),{status:403,headers:{...cors(origin),"Content-Type":"application/json"}});
 if(req.method==="GET"||req.method==="HEAD")return Response.redirect("https://ojorgesantos.github.io/comunidade/",302);
 return new Response(JSON.stringify({error:"O check-in antigo foi encerrado. Acesse a Comunidade e entre na sua conta para registrar presença."}),{status:410,headers:{...cors(origin),"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"}});
});