const PROJECT_URL = "https://zhadzgjghuruflobevrp.supabase.co";
const ALLOWED = new Set(["https://ojorgesantos.github.io","https://divulgacearavagas.wordpress.com"]);
const PUBLISHABLE = "sb_publishable_XzPbCAvEnG1TeR4cOeYKOA_r26onemx";
function cors(origin: string | null) {
  const allowed = origin && ALLOWED.has(origin) ? origin : "https://ojorgesantos.github.io";
  return {"Access-Control-Allow-Origin":allowed,"Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"content-type, apikey, authorization","Vary":"Origin"};
}
function json(data: unknown,status=200,origin:string|null=null) {
  return new Response(JSON.stringify(data),{status,headers:{...cors(origin),"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
}
async function hashIp(ip:string,key:string) {
  const cryptoKey=await crypto.subtle.importKey("raw",new TextEncoder().encode(key),{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  const sig=await crypto.subtle.sign("HMAC",cryptoKey,new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(sig)).map(b=>b.toString(16).padStart(2,"0")).join("");
}
Deno.serve(async(req:Request)=>{
 const origin=req.headers.get("origin");
 if(req.method==="OPTIONS") return new Response(null,{status:204,headers:cors(origin)});
 if(req.method!=="POST") return json({error:"Método não permitido."},405,origin);
 if(origin && !ALLOWED.has(origin)) return json({error:"Origem não autorizada."},403,origin);
 const apikey=req.headers.get("apikey")||"";
 if(apikey!==PUBLISHABLE) return json({error:"Solicitação não autorizada."},401,origin);
 try {
  const body=await req.json();
  const mode=String(body?.mode||"nickname");
  const nickname=String(body?.nickname||"").trim().toLowerCase();
  const tag=String(body?.tag||"").trim();
  const email=String(body?.email||"").trim().toLowerCase();
  const password=String(body?.password||"");
  if(!/^[a-z0-9_]{3,20}$/.test(nickname)) return json({error:"Use um nickname de 3 a 20 caracteres: letras, números ou _."},400,origin);
  if(!/^[a-zA-Z0-9_-]{3,20}$/.test(tag)) return json({error:"A TAG deve ter de 3 a 20 caracteres: letras, números, _ ou hífen."},400,origin);
  if(mode!=="email" && mode!=="nickname" && mode!=="google") return json({error:"Modalidade de cadastro inválida."},400,origin);
  if(mode!=="google" && (password.length<8 || password.length>72 || !/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password))) return json({error:"Use uma senha de pelo menos 8 caracteres, com letras maiúsculas, minúsculas e números."},400,origin);
  if(mode==="email" && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) return json({error:"Informe um e-mail válido."},400,origin);
  const serviceKey=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if(!serviceKey) throw new Error("Configuração segura indisponível.");
  const forwarded=req.headers.get("x-forwarded-for")||"";
  const ip=req.headers.get("cf-connecting-ip")||req.headers.get("x-real-ip")||forwarded.split(",")[0].trim();
  if(!ip) return json({error:"Não foi possível validar a solicitação. Tente novamente."},400,origin);
  const ipHash=await hashIp(ip,serviceKey);
  const rate=await fetch(PROJECT_URL+"/rest/v1/rpc/community_check_signup_rate_limit",{method:"POST",headers:{"apikey":serviceKey,"Authorization":"Bearer "+serviceKey,"Content-Type":"application/json"},body:JSON.stringify({p_ip_hash:ipHash})});
  if(!rate.ok || await rate.json()!==true) return json({error:"Limite de cadastros atingido para esta conexão. Tente novamente mais tarde."},429,origin);
  if(mode==="google") return json({success:true,message:"Cadastro Google autorizado para esta conexão."},200,origin);
  if(mode==="email") {
   const signup=await fetch(PROJECT_URL+"/auth/v1/signup",{method:"POST",headers:{"apikey":PUBLISHABLE,"Content-Type":"application/json"},body:JSON.stringify({email,password,data:{community_nickname:nickname,community_tag:tag,login_method:"email"}})});
   const signupResult=await signup.json().catch(()=>null);
   if(!signup.ok) {
    const detail=String(signupResult?.msg||signupResult?.message||signupResult?.error_description||"");
    if(signup.status===422 || signup.status===409) return json({error:"Não foi possível concluir o cadastro. Confira se o e-mail já está cadastrado."},409,origin);
    console.error("Email signup failed",signup.status,detail);
    return json({error:"Não foi possível criar a conta por e-mail. Confira os dados e tente novamente."},400,origin);
   }
   return json({success:true,requiresEmailConfirmation:true,message:"Cadastro recebido. Verifique sua caixa de entrada para confirmar o e-mail."},201,origin);
  }
  const internalEmail=nickname+"@members.divulgacearavagas.com";
  const created=await fetch(PROJECT_URL+"/auth/v1/admin/users",{method:"POST",headers:{"apikey":serviceKey,"Authorization":"Bearer "+serviceKey,"Content-Type":"application/json"},body:JSON.stringify({email:internalEmail,password,email_confirm:true,user_metadata:{community_nickname:nickname,community_tag:tag,login_method:"nickname"}})});
  const result=await created.json().catch(()=>null);
  if(!created.ok) {
   if(created.status===422 || created.status===409) return json({error:"Esse nickname já está em uso. Escolha outro."},409,origin);
   console.error("Nickname signup failed",created.status,result);
   return json({error:"Não foi possível criar sua conta agora. Tente novamente."},400,origin);
  }
  return json({success:true,message:"Conta criada. Agora entre usando seu nickname e senha."},201,origin);
 } catch(error) {
  console.error("Community nickname signup error",error);
  return json({error:"O cadastro está temporariamente indisponível."},500,origin);
 }
});