"use strict";
function numeros(add){
  let seed=202612;
  function rnd(a,b){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return a+Math.floor(seed/4294967296*(b-a+1))}
  function mix(a){let b=a.slice();for(let i=b.length-1;i>0;i--){let j=rnd(0,i);[b[i],b[j]]=[b[j],b[i]]}return b}
  function series(n,f){
    let used=new Set(); let tries=0;
    while(used.size<n && tries++<n*80){
      let q=f();if(!q||used.has(q[0]))continue;
      used.add(q[0]);q[1]();
    }
    if(used.size!==n)throw Error('Série incompleta '+used.size+' / '+n);
  }
  const formatter=new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2}),num=n=>formatter.format(n);
  const log='Raciocínio Lógico',mat='Matemática',est='Estatística',ct='Contabilidade';
  function problem(topic,prompt,x,wrong,reason,disc=mat,suffix='',roles='IED',unit=1){
    const vals=[x,...wrong,...[1,-2,2,-1,3,-3,4,-4,5,6].map(d=>x+d*unit)];
    const choices=[...new Set(vals.filter(y=>y>=0&&Number.isFinite(y)).map(y=>num(y)+suffix))].slice(0,5);
    return [prompt,()=>add(disc,topic,prompt,choices,0,reason,roles,'')];
  }
  const range=n=>Array.from({length:n},(_,i)=>i);
  const one=a=>a[rnd(0,a.length-1)];
  const pct=[5,10,15,20,25,30,35,40,45,50];
  series(140,()=>{
    const n=20*rnd(8,45),p=one(pct),c=n*p/100;
    return problem('Porcentagem', 'Dos '+num(n)+' registros recebidos no plantão, '+p+'% exigiram complementação. Quantos registros dispensaram essa etapa?',n-c,[c,n-p,n-2*c,c+n], 'A parcela dispensada é de '+(100-p)+'%. Calculando '+(100-p)+'% de '+num(n)+', obtemos '+num(n-c)+' registros.');
  });
  series(125,()=>{
    const n=20*rnd(5,40),p=one(pct),c=n*p/100;
    return problem('Porcentagem inversa','Após uma redução de '+p+'%, restaram '+num(n-c)+' solicitações pendentes. Quantas havia antes da redução?',n,[n-c,c,Math.round((n-c)*(1+p/100)),n+c,n+10], 'A quantidade final equivale a '+(100-p)+'% da inicial. Divida '+num(n-c)+' por '+num(1-p/100)+' para recuperar o total de '+n+'.');
  });
  series(92,()=>{
    const a=one(pct),b=one(pct),res=(100+a)*(100-b)/100;
    return problem('Variações sucessivas','O volume de atendimentos subiu '+a+'% em um mês e caiu '+b+'% no seguinte. O volume final corresponde a qual percentual do inicial?',res,[100+a-b,100+b-a,100-a*b/100,100+a*b/100,100-a,100+b], 'Tomando 100 como referência, o primeiro mês termina em '+(100+a)+'. Multiplicando por '+num(1-b/100)+', chegamos a '+num(res)+'% do valor inicial.',mat,'%');
  });
  series(135,()=>{
    const a=rnd(3,11),b=rnd(2,9),c=rnd(3,13),k=rnd(3,15),t=a*b*k,h=rnd(2,8);
    if(c===a||h===b||h*c===a*b)return;
    return problem('Proporcionalidade','Em '+b+' horas, '+a+' servidores conferem '+num(t)+' fichas. Mantido o ritmo individual e sem retrabalho, quantas fichas '+c+' servidores conferem em '+h+' horas?',c*h*k,[a*h*k,b*c*k,t,(c+h)*k], 'Cada servidor confere '+num(t)+' ÷ ('+a+' × '+b+') = '+k+' fichas por hora. Para a nova equipe, '+c+' × '+h+' × '+k+' = '+num(c*h*k)+'.');
  });
  series(125,()=>{
    const a=rnd(4,24),b=rnd(3,22),d=rnd(4,12),e=a+d,n=a+b;
    return problem('Sistemas de equações','Uma equipe separou '+n+' envelopes. Cada envelope pequeno contém 3 folhas e cada grande contém '+d+' folhas. Ao todo há '+(3*a+b*d)+' folhas. Quantos envelopes são grandes?',b,[a,n,Math.floor((3*a+b*d)/d),d+a], 'Se todos fossem pequenos, haveria '+(3*n)+' folhas. As '+(d-3)*b+' folhas extras correspondem a '+(d-3)+' por envelope grande. Logo, são '+b+' envelopes grandes.');
  });
  series(120,()=>{
    const a=rnd(8,45),d=rnd(2,13),n=rnd(5,16),x=n*(2*a+(n-1)*d)/2;
    return problem('Progressão aritmética','No primeiro dia foram catalogados '+a+' objetos. A cada novo dia, a quantidade catalogada aumentou em '+d+' em relação ao dia anterior. Quantos objetos foram catalogados nos '+n+' primeiros dias, ao todo?',x,[a+(n-1)*d,n*(a+n*d),x-n*d,x+n*d,n*a], 'O último termo é '+a+' + '+(n-1)+' × '+d+' = '+(a+(n-1)*d)+'. A soma de uma PA é a média dos extremos multiplicada pelo número de termos. O total é '+num(x)+'.');
  });
  series(88,()=>{
    const a=rnd(2,17),b=rnd(2,5),n=rnd(4,8);
    return problem('Progressão geométrica','A quantidade de arquivos de teste em cada rodada forma uma progressão geométrica de razão '+b+'. Se a primeira rodada gera '+a+' arquivos, quantos são gerados apenas na '+n+'ª rodada?',a*b**(n-1),[a*b**n,a*b**(n-2),a+(n-1)*b,a*(b**n-1)/(b-1)], 'Do primeiro ao '+n+'º termo há '+(n-1)+' multiplicações pela razão. Temos '+a+' × '+b+'^'+(n-1)+' = '+num(a*b**(n-1))+'.');
  });
  const fact=n=>n<=1?1:n*fact(n-1), comb=(n,k)=>fact(n)/(fact(k)*fact(n-k));
  series(122,()=>{
    const a=rnd(4,13),b=rnd(3,11),c=rnd(2,4),d=rnd(1,3),n=comb(a,c)*comb(b,d);
    return problem('Análise combinatória','Uma comissão sem cargos internos precisa ter '+c+' integrantes do setor A e '+d+' do setor B. Há '+a+' pessoas em A e '+b+' em B, sem sobreposição. Quantas comissões distintas podem ser formadas?',n,[comb(a+b,c+d),comb(a,c)+comb(b,d),n*fact(c),n*fact(c+d)],'A ordem de escolha é irrelevante. Calcule C('+a+', '+c+') × C('+b+', '+d+') = '+comb(a,c)+' × '+comb(b,d)+' = '+num(n)+'.');
  });
  series(116,()=>{
    const n=rnd(6,20),r=rnd(2,4),p=rnd(1,3),v=fact(n-p)/fact(n-p-r);
    if(n-p<r||!isFinite(v))return;
    return problem('Arranjos simples','Entre '+n+' agentes, '+p+' estão indisponíveis. Quantas listas ordenadas de '+r+' nomes diferentes podem ser montadas com os disponíveis, para definir a ordem das entrevistas?',v,[comb(n-p,r),(n-p)**r,fact(n)/fact(n-r),v*2], 'Restam '+(n-p)+' pessoas. Como a ordem importa e ninguém se repete, multiplique '+range(r).map(i=>n-p-i).join(' × ')+' = '+num(v)+'.');
  });
  series(155,()=>{
    const both=rnd(4,33),a=rnd(14,48)+both,b=rnd(10,50)+both,neither=rnd(4,20),n=a+b-both+neither;
    return problem('Conjuntos','Em um lote de '+n+' cadastros, '+a+' têm e-mail, '+b+' têm telefone e '+neither+' não têm nenhum desses contatos. Quantos têm exatamente uma dessas duas formas de contato?',n-neither-both,[both,a+b,n-neither,n-both], 'A união reúne '+(n-neither)+' cadastros. A interseção é '+a+' + '+b+' − '+(n-neither)+' = '+both+'. Retirando quem tem ambos da união, sobram '+(n-neither-both)+'.',log);
  });
  series(100,()=>{
    const a=rnd(12,38),b=rnd(22,59),c=rnd(5,25);
    return problem('Princípio das gavetas','Uma central usa '+a+' categorias mutuamente exclusivas, sem limite por categoria. Qual é o menor número de registros que garante pelo menos '+c+' na mesma categoria, qualquer que seja a distribuição?',a*(c-1)+1,[a*c,a*(c-1),a*c+1,(a-1)*c+1], 'É possível colocar '+(c-1)+' registros em cada uma das '+a+' categorias sem atingir a meta. O próximo registro garante a repetição desejada. Resultado: '+(a*(c-1)+1)+'.',log);
  });
  series(130,()=>{
    const per=rnd(4,12),delta=rnd(12,85),first=rnd(0,6),names=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'],x=(first+per*delta)%7;
    const prompt='A revisão de um arquivo ocorre a cada '+per+' dias corridos. A primeira ocorreu em '+names[first]+'. Em qual dia da semana ocorrerá a '+(delta+1)+'ª revisão?';
    return [prompt,()=>add(log,'Ciclos e calendários',prompt,[names[x],...mix(names.filter(s=>s!==names[x])).slice(0,4)],0,'São '+delta+' intervalos de '+per+' dias. O resto de '+per*delta+' na divisão por 7 é '+(per*delta%7)+'. Avance esse número de dias a partir de '+names[first]+'.','IED','')];
  });
  const facts=['a equipe chegou','a perícia foi solicitada','o termo foi assinado','a escala mudou','o arquivo foi localizado','a sala foi liberada','a testemunha compareceu','o plantão terminou','o laudo saiu','a ficha foi revista','o sistema voltou','o pedido foi aceito','a reunião começou','o servidor telefonou','a vistoria ocorreu','o alerta foi recebido','a chave foi entregue','o prazo venceu','a guia foi anexada','a cópia foi autenticada'];
  const neg=s=>s.split(' ').map((t,i)=>i===2?'não '+t:t).join(' '),initial=s=>s[0].toUpperCase()+s.slice(1);
  const prop=(a,b)=>[a+' e '+b,neg(a)+' ou '+neg(b),a+' e '+neg(b),neg(a)+' e '+neg(b),'se '+a+', então '+b,a+' ou '+b,'se '+b+', então '+a,neg(a)+' e '+b,neg(a)+' ou '+b].map(z=>initial(z)+'.');
  series(198,()=>{
    let [a,b]=mix(facts),k=one([0,4,5]),negIdx=({0:1,4:2,5:3})[k],out=prop(a,b),prompt='Considere a proposição “'+out[k]+'” Qual alternativa expressa sua negação lógica?';
    return [prompt,()=>add(log,'Negação de proposições',prompt,[out[negIdx],...mix([0,1,2,3,5,7,8].filter(z=>z!==negIdx)).slice(0,4).map(z=>out[z])],0,(k===4?'Uma condicional só é falsa quando o antecedente é verdadeiro e o consequente é falso.':'Pela lei de De Morgan, negam-se as duas proposições simples e troca-se o conectivo '+(k===0?'“e” por “ou”.':'“ou” por “e”.'))+' A negação é “'+out[negIdx]+'”','IED','')];
  });
  series(165,()=>{
    let [a,b,c]=mix(facts),v=rnd(0,1),p='Admita como verdadeiras as afirmações a seguir.\nI. Se '+a+', então '+b+'.\nII. Se '+b+', então '+c+'.\nIII. '+initial(v?a:neg(c))+'.\nQual conclusão decorre necessariamente das premissas?';
    return [p,()=>add(log,'Argumentos válidos',p,(v?[c,neg(a),neg(b),neg(c),a+' e '+neg(c)]:[neg(a),a,b,c,neg(a)+' e '+b]).map(t=>initial(t)+'.'),0,(v?'Aplique duas vezes a regra do modus ponens. A confirmação do antecedente de I leva à confirmação do antecedente de II.':'Aplique a contraposição primeiro a II e depois a I. Se o consequente é falso, o antecedente também é falso.')+' Portanto, '+(v?c:neg(a))+'.','IED','')];
  });
  const permutations=a=>a.length===1?[a]:a.flatMap(x=>permutations(a.filter(y=>y!==x)).map(z=>[x,...z]));
  const nn=['Ana','Beto','Caio','Dora','Eva'],orders=permutations(nn);
  const clues=[];
  for(let a of nn)for(let b of nn)if(a!==b){
    clues.push([a+' chegou antes de '+b+'.',o=>o.indexOf(a)<o.indexOf(b)]);
    clues.push([a+' chegou imediatamente depois de '+b+'.',o=>o.indexOf(a)===o.indexOf(b)+1]);
    if(a<b)clues.push(['Houve uma única chegada entre as de '+a+' e '+b+'.',o=>Math.abs(o.indexOf(a)-o.indexOf(b))===2]);
  }
  series(190,()=>{
    const scenario=one(orders),hints=mix(clues.filter(c=>c[1](scenario))).slice(0,4),valid=orders.filter(o=>hints.every(c=>c[1](o)));
    if(valid.length<2||valid.length>5)return;
    const ix=one(range(5).filter(i=>valid.every(o=>o[i]===scenario[i])));if(ix===undefined)return;
    const prompt='Ana, Beto, Caio, Dora e Eva chegaram em horários distintos.\n'+hints.map(c=>c[0]).sort().join('\n')+'\nQuem ocupou a '+(ix+1)+'ª posição na ordem de chegada?';
    return [prompt,()=>add(log,'Ordenação',prompt,nn,nn.indexOf(scenario[ix]),'As ordens que satisfazem simultaneamente as pistas são as seguintes.\n'+valid.map(a=>a.join(' · ')).join('\n')+'\nEm todas, '+scenario[ix]+' ocupa a '+(ix+1)+'ª posição.','IED','')];
  });
  series(118,()=>{
    const n=rnd(3,9),a=rnd(10,36),s=rnd(1,7),x=a+(n+1)*s;
    return problem('Média aritmética','Em '+n+' dias, o posto fez em média '+a+' atendimentos diários. Com mais um dia, a média subiu para '+(a+s)+'. Quantos atendimentos foram feitos no último dia?',x,[a+s,n*s,a+n*s,a+(n+2)*s], 'Multiplique cada média pelo respectivo número de dias e subtraia os totais. Assim, '+(a+s)+' × '+(n+1)+' − '+a+' × '+n+' = '+x+'.',est);
  });
  series(135,()=>{
    const a=mix(range(48)).slice(0,one([5,6,7,8])).map(i=>i+4),v=a.slice().sort((a,b)=>a-b),m=v.length/2,r=(v[Math.ceil(m)-1]+v[Math.floor(m)])/2;
    return problem('Mediana','Os tempos de espera de um grupo, em minutos, foram '+a.join(', ')+'. Qual foi a mediana dos tempos?',r,[a[Math.floor(m)],v[0],v.at(-1),v[Math.floor(m)+1],v[Math.ceil(m)-2]],'Em ordem crescente, temos '+v.join(', ')+'. '+(Number.isInteger(m)?'Calcule a média dos dois valores centrais, '+v[m-1]+' e '+v[m]+'.':'Selecione o número central, na '+Math.ceil(m)+'ª posição.')+' A mediana é '+num(r)+'.',est);
  });
  series(128,()=>{
    const a=rnd(3,14),b=rnd(2,17),n=a+b,ans=100*a*(a-1)/n/(n-1);
    return problem('Probabilidade sem reposição','Uma caixa contém '+a+' fichas azuis e '+b+' brancas. Duas são escolhidas ao acaso, sem reposição. Qual a probabilidade de ambas serem azuis? Arredonde a duas casas decimais quando necessário.',ans,[100*a*a/n/n,100*b*(b-1)/n/(n-1),100*a/n,100*a*b/n/(n-1),100-ans,100*b/n], 'Na segunda retirada, resta uma ficha azul a menos se a primeira for azul. O produto ('+a+'/'+n+') × ('+(a-1)+'/'+(n-1)+') equivale a aproximadamente '+num(ans)+'%.',est,'%');
  });
  series(130,()=>{
    const a=rnd(6,33),b=rnd(7,28),c=rnd(3,18),d=rnd(6,30),n=a+b+c+d;
    return problem('Probabilidade condicional','Pela manhã, foram analisados '+(a+b)+' pedidos, com '+a+' deferimentos. À tarde, analisaram-se '+(c+d)+' pedidos, com '+c+' deferimentos. Sorteia-se um pedido entre todos os analisados. Sabendo que ele foi deferido, qual a chance de ser da manhã? Arredonde a duas casas decimais se preciso.',100*a/(a+c),[100*a/(a+b),100*a/n,100*c/(a+c),100*(a+c)/n,100*(a+b)/n,100*d/(b+d)],'O universo se restringe aos '+(a+c)+' deferimentos. Destes, '+a+' ocorreram pela manhã, resultando em '+num(100*a/(a+c))+'%.',est,'%');
  });
  series(110,()=>{
    const a=rnd(2,9),b=rnd(2,9),m=rnd(11,32),v=(a*a+b*b)/2;
    if(a>=b)return;
    return problem('Variância populacional','Uma unidade registrou '+mix([m-a,m+a,m-b,m+b]).join(', ')+' atendimentos em quatro dias, respectivamente. Tratando os quatro dias como toda a população, qual a variância dessas contagens?',v,[m,v*4/3,Math.sqrt(v),v*4,2*b,a+b],'A média é '+m+'. Os desvios em relação à média são ±'+a+' e ±'+b+'. A variância populacional é a soma dos quadrados dividida por 4, ou seja, '+(4*v)+' ÷ 4 = '+num(v)+'.',est);
  });
  series(100,()=>{
    const a=rnd(2,18),b=rnd(3,21),x=rnd(10,32),y=rnd(33,65),v=(a*x+b*y)/(a+b);
    if(a===b)return;
    return problem('Média ponderada','No setor A, '+a+' entrevistas duraram em média '+x+' minutos. No setor B, '+b+' entrevistas duraram em média '+y+' minutos. Qual foi a duração média das entrevistas dos dois setores juntos? Arredonde a duas casas decimais se necessário.',v,[(x+y)/2,(b*x+a*y)/(a+b),x,y,v-2,v+2], 'O tempo acumulado é '+a+' × '+x+' + '+b+' × '+y+' = '+(a*x+b*y)+' minutos. Dividindo pelas '+(a+b)+' entrevistas, obtemos '+num(v)+' minutos.',est);
  });
  series(122,()=>{
    const a=10*rnd(9,35),b=rnd(12,58),d=rnd(9,43),v=a-b;
    return problem('Equação patrimonial','Uma entidade possui ativos de R$ '+a+' mil e passivos de R$ '+b+' mil. Adquire equipamentos por R$ '+d+' mil, totalmente a prazo e sem juros. Sem outros eventos, qual o patrimônio líquido após a compra, em milhares de reais?',v,[v+d,v-d,a+d,b+d], 'A compra eleva o ativo e o passivo pelo mesmo montante. O patrimônio líquido permanece em '+(a+d)+' − '+(b+d)+' = '+v+' mil reais.',ct,'','I');
  });
  series(124,()=>{
    const a=rnd(25,85),b=rnd(3,15),c=rnd(2,8),d=rnd(2,19);
    return problem('Regime de competência','Valores em milhares de reais. Em março, uma empresa prestou serviços de '+a+', dos quais '+d+' serão recebidos em abril. Incorreu em despesas de '+b+' em março e pagou uma dívida de '+c+' relativa a uma despesa de fevereiro. Sem tributos ou outros eventos, qual foi o lucro de março?',a-b,[a-b-c,a-b-d,a-b-c-d,a-d,a], 'Pela competência, a receita de março é '+a+' e a despesa é '+b+'. O recebimento posterior e a liquidação de obrigação anterior não alteram esse resultado. O lucro é de '+(a-b)+' mil reais.',ct,'','I');
  });
  series(104,()=>{
    const a=rnd(20,76),b=rnd(14,35),c=rnd(7,27),d=rnd(2,8);
    return problem('Fluxo de caixa','No início do dia, o caixa era de R$ '+a+' mil. Houve R$ '+b+' mil em recebimentos, pagamento de R$ '+c+' mil a fornecedores e venda a prazo de R$ '+d+' mil, sem entrada. Qual foi o caixa no fim do dia, em milhares de reais?',a+b-c,[a+b-c+d,a+b,a+b-c-d,a-c], 'Considere as entradas e saídas efetivas. A venda a prazo não movimenta o caixa neste dia. Saldo final de '+a+' + '+b+' − '+c+' = '+(a+b-c)+' mil reais.',ct,'','I');
  });
  series(116,()=>{
    const p=rnd(4,18),t=rnd(3,9),m=rnd(2,10),x=p*t+m;
    return problem('Depreciação linear','Uma máquina de R$ '+x+' mil tem vida útil de '+t+' anos e valor residual de R$ '+m+' mil. Pelo método linear, quanto será reconhecido de depreciação em um ano completo de uso, em milhares de reais?',p,[x/t,(x+m)/t,x-m,p+m,p-1], 'A base depreciável é o custo menos o valor residual. Distribua-a igualmente pelos anos de vida útil. ('+x+' − '+m+') ÷ '+t+' = '+p+' mil reais.',ct,'','I');
  });
}
