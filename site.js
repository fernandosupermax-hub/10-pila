/* 10 Pila fora do Claude: login com Firebase e a mesma API de dados que o app usa no Claude. */
(function(){
var K="fin1";
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}}
function clearLocal(){ls(K,null);ls(K+"_pend",null);ls(K+"_uid",null)}
if(!ls(K+"_uid"))clearLocal();
var css='#lg{position:fixed;inset:0;z-index:99999;background:#0A1512;display:flex;align-items:flex-start;justify-content:center;overflow:auto;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#lg .bx{color:#EAF4EE;color-scheme:dark;width:100%;max-width:380px;margin:10vh 16px 24px;background:#10201A;border:1px solid #1C362A;border-radius:22px;padding:26px 22px}#lg h1{margin:0 0 6px;font-size:34px;font-weight:800;letter-spacing:-.02em;color:#EAF4EE}#lg h1 span{color:#B8F04D}#lg p{margin:0 0 16px;color:#8FB3A0;font-size:14px}#lg label{display:block;font-size:13px;color:#8FB3A0;margin:12px 0 5px}#lg input{width:100%;box-sizing:border-box;font-size:16px;padding:14px;color:#EAF4EE;-webkit-text-fill-color:#EAF4EE;caret-color:#B8F04D;border:1px solid #1C362A;border-radius:14px;background:#0C1A15}#lg input::placeholder{color:#4F6F60;-webkit-text-fill-color:#4F6F60}#lg input:focus{outline:2px solid #B8F04D;outline-offset:1px}#lg .pw{position:relative}#lg .pw input{padding-right:52px}#lg .pw .eye{position:absolute;right:4px;top:4px;bottom:4px;width:44px;min-height:0;margin:0;padding:0;border:0;background:transparent;font-size:20px;display:flex;align-items:center;justify-content:center;color:#8FB3A0}#lg button{color:#EAF4EE;width:100%;box-sizing:border-box;font-size:16px;min-height:52px;padding:12px;border-radius:14px;border:1px solid #1C362A;background:transparent;margin-top:12px;cursor:pointer;font-family:inherit}#lg button.p{background:#B8F04D;color:#0A1512;border-color:#B8F04D;font-weight:700}#lg .er{color:#FF8A7A;font-size:14px;min-height:18px;margin-top:10px}#lg .ok{color:#B8F04D}#lg a{color:#B8F04D;font-size:14px;cursor:pointer;text-decoration:underline}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
var MODE="in";
function box(){var c=MODE==="up";return'<div class="bx"><h1>10 <span>Pila</span></h1><p>'+(c?"Crie sua conta com e-mail e uma senha.":"Entre com seu e-mail e senha.")+'</p><label for="lge">E-mail</label><input id="lge" type="email" autocomplete="email"><label for="lgs">Senha'+(c?" (mínimo 6 caracteres)":"")+'</label><div class="pw"><input id="lgs" type="password" autocomplete="'+(c?"new-password":"current-password")+'">'+eye("lgs")+'</div>'+(c?'<label for="lgs2">Repita a senha</label><div class="pw"><input id="lgs2" type="password" autocomplete="new-password">'+eye("lgs2")+'</div><label for="lgt">Telefone com DDD (WhatsApp)</label><input id="lgt" type="tel" inputmode="tel" autocomplete="tel" placeholder="(51) 99999-9999">':"")+'<div class="er" id="lger"></div><button class="p" id="lgb">'+(c?"Criar conta":"Entrar")+'</button><button id="lgm">'+(c?"Já tenho conta: entrar":"Criar uma conta nova")+'</button>'+(c?"":'<p style="margin-top:14px"><a id="lgf">Esqueci minha senha</a></p>')+'</div>'}
function eye(id){return'<button type="button" class="eye" data-eye="'+id+'" aria-label="Mostrar senha" title="Mostrar senha">👁</button>'}
function show(msg){var o=document.getElementById("lg");if(!o){o=document.createElement("div");o.id="lg";document.body.appendChild(o)}o.innerHTML=msg?'<div class="bx"><h1>10 <span>Pila</span></h1><p>'+msg+'</p></div>':box();o.style.display="flex";
var b=document.getElementById("lgb");if(!b)return;b.onclick=go;document.getElementById("lgm").onclick=function(){MODE=MODE==="up"?"in":"up";show()};var f=document.getElementById("lgf");if(f)f.onclick=forgot;Array.prototype.forEach.call(o.querySelectorAll("[data-eye]"),function(b){b.onclick=function(){var i=document.getElementById(b.getAttribute("data-eye")),v=i.type==="password";i.type=v?"text":"password";b.textContent=v?"🙈":"👁";b.setAttribute("aria-label",v?"Esconder senha":"Mostrar senha");b.title=b.getAttribute("aria-label");i.focus()}});
o.onkeydown=function(e){if(e.key==="Enter")go()};setTimeout(function(){var i=document.getElementById("lge");if(i)i.focus()},30)}
function hide(){var o=document.getElementById("lg");if(o)o.style.display="none"}
function err(m,ok){var e=document.getElementById("lger");if(e){e.textContent=m;e.className=ok?"er ok":"er"}}
function why(e){var c=e&&e.code||"";if(/invalid-email/.test(c))return"E-mail inválido.";if(/invalid-credential|wrong-password|user-not-found/.test(c))return"E-mail ou senha errados.";if(/email-already-in-use/.test(c))return"Já existe uma conta com esse e-mail. Use Entrar.";if(/weak-password/.test(c))return"Senha fraca: use pelo menos 6 caracteres.";if(/too-many-requests/.test(c))return"Muitas tentativas. Espere alguns minutos.";if(/network/.test(c))return"Sem internet agora.";return"Não deu certo ("+c+")."}
var A,DB,F=window.FB;
function go(){var e=document.getElementById("lge").value.trim(),s=document.getElementById("lgs").value;if(!e||!s){err("Preencha e-mail e senha.");return}
if(MODE==="up"){if(s!==document.getElementById("lgs2").value){err("As duas senhas não são iguais.");return}var t=telFmt(document.getElementById("lgt").value);if(!t){err("Informe o telefone com DDD, por exemplo (51) 99999-9999.");return}ls(K+"_tel",t);err("Criando conta…",1);F.createUserWithEmailAndPassword(A,e,s).catch(function(x){err(why(x))})}
else{err("Entrando…",1);F.signInWithEmailAndPassword(A,e,s).catch(function(x){err(why(x))})}}
function forgot(){var e=document.getElementById("lge").value.trim();if(!e){err("Digite seu e-mail acima e toque de novo em Esqueci minha senha.");return}F.sendPasswordResetEmail(A,e).then(function(){err("Enviamos um e-mail para trocar a senha. Veja também o spam.",1)},function(x){err(why(x))})}
var userP=null,resU;userP=new Promise(function(r){resU=r});
function wrapDoc(path){var r=F.doc(DB,path);return{get:function(){return F.getDoc(r).then(function(s){return{exists:s.exists(),data:function(){return s.data()},id:s.id}})},set:function(d){return F.setDoc(r,d)},delete:function(){return F.deleteDoc(r)},collection:function(n){return wrapCol(path+"/"+n)}}}
function wrapCol(path){return{get:function(){return F.getDocs(F.collection(DB,path)).then(function(q){return{docs:q.docs.map(function(d){return{id:d.id,data:function(){return d.data()}}})}})},doc:function(id){return wrapDoc(path+"/"+id)}}}
var dbNs={doc:function(p){return wrapDoc(p)}};
window.claude={use:function(n){if(n==="db")return userP.then(function(u){return u?dbNs:null});if(n==="user")return userP.then(function(u){return u?{id:function(){return Promise.resolve(u.uid)}}:null});return Promise.resolve(null)}};
window.SITE={email:"",logout:function(){clearLocal();F.signOut(A).then(function(){location.reload()})}};
function start(){if(!window.FB_CONFIG||!F){show("O app ainda não foi configurado. Volte daqui a pouco.");return}
var app=F.initializeApp(window.FB_CONFIG);A=F.getAuth(app);DB=F.initializeFirestore(app,{ignoreUndefinedProperties:true});
show("Carregando…");
F.onAuthStateChanged(A,function(u){if(!u){if(ls(K+"_uid"))clearLocal();show();return}
if(ls(K+"_uid")!==u.uid){clearLocal();ls(K+"_uid",u.uid);location.reload();return}
SITE.email=u.email||"";hide();resU(u);conta(u)})}
/* Painel do dono: cada conta deixa um registro (e-mail, criação, último uso) para o dono ver quantas pessoas usam o app. */
function telFmt(v){var d=String(v||"").replace(/\D/g,"");if(d.length>11&&d.indexOf("55")===0)d=d.slice(2);if(d.length<10||d.length>11)return"";return"("+d.slice(0,2)+") "+d.slice(2,d.length-4)+"-"+d.slice(-4)}
/* Telefone: pedido no cadastro; quem já tinha conta responde uma vez ao abrir o app. */
function askTel(ref){var o=document.getElementById("lg");if(!o){o=document.createElement("div");o.id="lg";document.body.appendChild(o)}
o.innerHTML='<div class="bx"><h1>10 <span>Pila</span></h1><p>Falta só um dado: qual é o seu telefone? Ele serve para a gente falar com você sobre o app, se precisar.</p><label for="lgt">Telefone com DDD (WhatsApp)</label><input id="lgt" type="tel" inputmode="tel" autocomplete="tel" placeholder="(51) 99999-9999"><div class="er" id="lger"></div><button class="p" id="lgb">Salvar</button></div>';o.style.display="flex";
var b=document.getElementById("lgb");function sv(){var t=telFmt(document.getElementById("lgt").value);if(!t){err("Informe o telefone com DDD, por exemplo (51) 99999-9999.");return}err("Salvando…",1);F.setDoc(ref,{tel:t},{merge:true}).then(hide,hide)}
b.onclick=sv;o.onkeydown=function(e){if(e.key==="Enter")sv()};setTimeout(function(){var i=document.getElementById("lgt");if(i)i.focus()},30)}
function conta(u){var no=function(){};var cr="";try{cr=new Date(u.metadata.creationTime).toISOString()}catch(e){}
var ref=F.doc(DB,"contas/"+u.uid),d={em:u.email||"",cr:cr,ul:new Date().toISOString()},tp=ls(K+"_tel");if(tp)d.tel=tp;
F.setDoc(ref,d,{merge:true}).then(function(){if(tp)ls(K+"_tel",null);return F.getDoc(ref)}).then(function(s){if(s&&s.exists()&&!s.data().tel)askTel(ref)}).catch(no);
SITE.contas=function(){return F.getDocs(F.collection(DB,"contas")).then(function(q){return q.docs.map(function(d){return d.data()})})};
SITE.resetSenha=function(em){return F.sendPasswordResetEmail(A,em)};
SITE.virarDono=function(){return F.setDoc(F.doc(DB,"admin/dono"),{uid:u.uid,d:new Date().toISOString()}).then(function(){SITE.dono=true;SITE.semDono=false})};
F.getDoc(F.doc(DB,"admin/dono")).then(function(s){SITE.dono=s.exists()&&s.data().uid===u.uid;SITE.semDono=!s.exists();if(window.render)try{render()}catch(x){}}).catch(no)}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
/* Convite de instalação: guarda o pedido do navegador para o botão "Instalar app". */
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.PWA_EVT=e;if(window.render)try{render()}catch(x){}});
window.addEventListener("appinstalled",function(){window.PWA_EVT=null;window.PWA_OK=1;if(window.render)try{render()}catch(x){}});
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})});
})();
