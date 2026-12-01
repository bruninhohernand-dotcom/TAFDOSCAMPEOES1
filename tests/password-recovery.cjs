const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const source=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const block=source.slice(source.indexOf('async function requestPasswordReset()'),source.indexOf('async function signup()'));
const run=new Function('assert','URL',`return (async()=>{
 let authBusy=false,recoveryActive=false,recoveryAuthorized=false,session=null,appRole='visitante',appProfile=null,currentAluno=null,pendingView=null,authRouteVersion=0,view='',requests=[],updates=[],signouts=0;
 const nodes=new Map();const $=id=>{if(!nodes.has(id))nodes.set(id,{value:'',disabled:false,textContent:'',checkValidity:()=>true});return nodes.get(id)};
 const toast=()=>{},go=id=>view=id,setAuthUI=()=>{},resetAuthState=()=>{session=null;appRole='visitante'},location={origin:'https://example.invalid',pathname:'/taf/',href:'https://example.invalid/taf/?recuperar=1'},history={replaceState(){}};
 const sb={auth:{resetPasswordForEmail:async(email,opts)=>{requests.push([email,opts]);return {error:null}},updateUser:async v=>{updates.push(v);return {error:null}},signOut:async()=>{signouts++;return {error:null}}}};
 ${block}
 await requestPasswordReset();assert.equal(requests.length,0);
 $('#loginEmail').value='test@example.invalid';await requestPasswordReset();assert.equal(requests.length,1);assert.equal(requests[0][1].redirectTo,'https://example.invalid/taf/?recuperar=1');
 await saveRecoveryPassword();assert.equal(updates.length,0);
 beginPasswordRecovery({user:{id:'fake'}});assert.equal(view,'recovery');assert.ok(recoveryAuthorized);assert.equal($('#recoverySave').disabled,false);
 $('#recoveryPassword').value='abcdefghi';$('#recoveryConfirm').value='different';await saveRecoveryPassword();assert.equal(updates.length,0);
 $('#recoveryConfirm').value='abcdefghi';await saveRecoveryPassword();assert.equal(updates.length,1);assert.equal(signouts,1);assert.equal(recoveryActive,false);assert.equal(view,'auth');assert.equal(session,null);
 beginPasswordRecovery(null);assert.equal(recoveryAuthorized,false);assert.equal($('#recoverySave').disabled,true);await cancelRecovery();assert.equal(view,'auth');assert.equal(recoveryActive,false);
})()`);
run(assert,URL).then(()=>console.log('PASS: recuperação de senha (Auth simulado)')).catch(e=>{console.error(e);process.exitCode=1});
