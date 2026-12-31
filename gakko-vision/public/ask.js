// 「わからないことを聞く」の画面。答えとして出すのは soan.json の原文だけ。
import{makeIndex,search}from'./search.js';
const $=i=>document.getElementById(i),d=$('ask');let D,ix;
const load=async()=>{if(!D){D=await(await fetch('soan.json')).json();ix=makeIndex(D)}};
const EASY=['tankyu','manabikata','dodai','support','anshin','nakama','kokoro','mirai','yutori','chiiki'],NAME=['探究','学び方','学びの土台','サポート','安心','なかま','心と体','未来','ゆとり','地域'];
const QS=['先生の仕事は減りますか？','授業の時間は変わるの？','学校に行きづらい子への支援は？','タブレットのデータは何に使うの？','SELって何？'];
const PQ={tankyu:'探究フォーラムって何？',manabikata:'学び方は自分で選べるの？',dodai:'非認知能力って何？',support:'サポート委員会って何？',anshin:'いじめにはどう対応するの？',nakama:'ルールは子どもも決められる？',kokoro:'読書や体験活動は増えるの？',mirai:'職場体験では何をするの？',yutori:'チーム担任制って何？',chiiki:'地域の人は何ができるの？'};
const SOS=/死にた|しにた|死のう|消えたい|きえたい|自殺|自分を傷つけ|リスカ|殺され|殴られ|なぐられ|虐待|(いじめ|無視)(られて|されて)|たすけて|助けて(ください|ほしい)/,SOFT=/つらい|辛い|もう(むり|無理)|しんどい|こわい|怖い/;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const log=$('alog');
function chips(){const s=location.hash.slice(1),l=PQ[s]?[PQ[s],...QS.slice(0,3)]:QS.slice(0,4);$('aq').replaceChildren(...l.map(q=>{const b=el('button','',q);b.type='button';b.onclick=()=>run(q);return b}))}
function card(c){const a=el('article','acard'),h=el('p','apg',/^\d/.test(c.p)?`素案 ${c.p}ページ`:c.p);
 a.append(h,el('p','ahd',c.h.split('　').slice(-2).join('　')),el('blockquote','',c.t));
 const m=c.h.match(/－([①-⑩])/);if(m){const n='①②③④⑤⑥⑦⑧⑨⑩'.indexOf(m[1]),l=el('a','',`やさしい説明を読む「${NAME[n]}」`);l.href='#'+EASY[n];l.onclick=()=>d.close();a.append(l)}return a}
let busy=false;
async function run(q){q=q.trim();if(q.length<2||busy)return;busy=true;$('ai').value='';$('aq').hidden=true;
 log.append(el('p','ame',q));const w=el('div','abot');w.append(el('p','await','素案をさがしています…'));log.append(w);w.previousSibling.scrollIntoView({block:'start'});
 const out=[];
 if(SOS.test(q)||SOFT.test(q)){const s=el('div','asos');s.append(el('p','','つらいことがあるときは、ひとりでかかえないで、話してみてください。'));const t=el('a','','24時間子供SOSダイヤル\n0120-0-78310');t.href='tel:0120078310';s.append(t,el('p','','夜でも休みの日でも、無料で電話できます。まわりの話しやすい大人に伝えても大丈夫です。命の危険があるときは、110番か119番に電話してください。'));out.push(s)}
 if(!SOS.test(q))try{await load();let r;
  try{const c=new AbortController(),t=setTimeout(()=>c.abort(),20000);const x=await fetch('/api/ask',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({q}),signal:c.signal});clearTimeout(t);if(!x.ok)throw 0;r=await x.json();if(!Array.isArray(r.ids))throw 0}
  catch{r={ids:search(ix,q,3).filter(x=>x.s>=4).map(x=>x.i),mode:'word'}}
  const cs=r.ids.map(i=>D[i]).filter(Boolean);
  if(!cs.length)out.push(el('p','','素案の中に見つけられませんでした。言い方を変えると、見つかることがあります。'));
  else out.push(el('p','',r.mode==='ai'?'素案には、こう書かれています。':'ことばが近いところです。質問の答えではないこともあります。'),...cs.map(card))}
 catch{out.push(el('p','','うまくさがせませんでした。少し待って、もう一度ためしてください。'))}
 w.replaceChildren(...out);busy=false;w.previousSibling.scrollIntoView({block:'start'})}
$('af').onsubmit=e=>{e.preventDefault();run($('ai').value)};
$('askb').onclick=$('askc').onclick=()=>{chips();if(!log.childElementCount)$('aq').hidden=false;d.showModal();load().catch(()=>{})};
$('ax').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};
addEventListener('hashchange',()=>{$('aq').hidden=false});
