import {env} from 'cloudflare:workers';
import {chatGPTSignInPath,getChatGPTUser} from '../chatgpt-auth';
import {adminList,privateHeaders} from '../../lib/registrations';
import {budgetSummary} from '../../lib/radar-tutor';
import {renderCadastros} from '../../lib/cadastros-view';
export const dynamic="force-dynamic";
async function handle(req:Request){
  const {status,data}=await adminList(req,env,await getChatGPTUser());
  const headers={...privateHeaders,"Content-Type":"text/html; charset=utf-8",
    "Content-Security-Policy":"default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"};
  if(data&&status===200){
    const budget=env.DB?await budgetSummary(env.DB).catch(()=>null):null;
    return new Response(renderCadastros(data,budget),{headers});
  }
  const signin=status===401;
  const info=signin?'Entre com a conta de desenvolvedor do Radar IA.':status===403?'Esta área é exclusiva do desenvolvedor.':'Não foi possível consultar os cadastros. Tente novamente.';
  return new Response(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Área restrita · Radar IA PCBA</title>
    <link href="/cadastros.css" rel="stylesheet"><main class="wrap"><h1 class="title">Radar IA PCBA</h1><p>${info}</p>
    ${signin?'<p><a href="'+chatGPTSignInPath('/cadastros')+'" target="_top">Continuar com o Radar IA</a></p>':''}
    <a href="/">Voltar ao Radar</a></main></html>`,{headers,status});
}
export { handle as GET, handle as POST };
