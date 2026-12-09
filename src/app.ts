import './style.css';
import 'katex/dist/katex.min.css';
import katex from 'katex';
import seedData from './data.js';
import { branches, branchById, modes, relationNames, searchNodes, filterGraph, graphMetrics, nodeYear, endpointId } from './catalog.js';
import { Observatory } from './graph';
import { CanvasObservatory } from './canvas-graph';
import type { GraphCallbacks } from './interaction';
import type { AtlasData, AtlasNode, AtlasLink, BranchId, Filters, Relation, ViewMode } from './types';

const $ = <T extends HTMLElement = HTMLElement>(id:string):T => {const e=document.getElementById(id);if(!e)throw new Error(`Missing interface element: ${id}`);return e as T;};
const escape=(value:unknown)=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
function safeUrl(url:string){try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:'#';}catch{return '#';}}
const years=(node:AtlasNode)=>node.kind==='person'?`${node.born} — ${node.died??'至今'}`:`${node.year} · 代表性年代`;
let data=seedData as unknown as AtlasData;
let nodeMap:Map<string,AtlasNode>;
let metrics:ReturnType<typeof graphMetrics>;
let mode:ViewMode='concept';
let selected:AtlasNode|null=null;
let pinned:AtlasNode|null=null;
let visibleIds=new Set<string>();
let observatory:Observatory|CanvasObservatory|null=null;
let filters:Filters;
let minYear=1700,maxYear=2026;
let results:AtlasNode[]=[],searchIndex=0;
let showLabels=true,rotate=false;
let toastTimer:ReturnType<typeof setTimeout>;
let graphFailed=false;
let filterTimer:ReturnType<typeof setTimeout>;
let mouse={x:innerWidth/2,y:innerHeight/2};
const search=$<HTMLInputElement>('search-input'),searchResults=$('search-results');
const inputMin=$<HTMLInputElement>('year-min'),inputMax=$<HTMLInputElement>('year-max');
const dialog=$<HTMLDialogElement>('about-dialog');

function toast(message:string){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>{$('toast').hidden=true;},3400);}
function wikiUrl(node:AtlasNode){return `https://en.wikipedia.org/wiki/${encodeURIComponent(node.wikiTitle.replaceAll(' ','_'))}${node.wikiFragment?'#'+encodeURIComponent(String(node.wikiFragment)):''}`;}
function updateCounts(){ $('count-people').textContent=String(data.nodes.filter(n=>n.kind==='person').length);$('count-theories').textContent=String(data.nodes.filter(n=>n.kind==='theory').length);$('count-links').textContent=data.links.length.toLocaleString('en-US'); }
function renderBranches(){
  $('branch-filters').innerHTML=branches.map(b=>`<button class="branch-filter ${filters.branches.has(b.id as BranchId)?'is-active':''}" data-branch="${b.id}" type="button" aria-pressed="${filters.branches.has(b.id as BranchId)}" title="切换${b.name}；Shift 点击只显示此分支" style="--branch-color:${b.color}"><i class="branch-dot" aria-hidden="true"></i><span class="branch-name">${b.name}</span><span class="branch-count">${data.nodes.filter(n=>n.branch===b.id).length}</span><svg class="branch-check" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="m3 7 2.5 2.5L11 4"/></svg></button>`).join('');
}
function renderRange(){
  inputMin.min=inputMax.min=String(minYear);inputMin.max=inputMax.max=String(maxYear);inputMin.value=String(filters.from);inputMax.value=String(filters.to);
  $('year-start-label').textContent=String(filters.from);$('year-end-label').textContent=String(filters.to);
  const from=(filters.from-minYear)/(maxYear-minYear)*100,to=(filters.to-minYear)/(maxYear-minYear)*100;
  $('range-selected').style.left=`${from}%`;$('range-selected').style.right=`${100-to}%`;
  inputMin.setAttribute('aria-valuetext',`${filters.from} 年`);inputMax.setAttribute('aria-valuetext',`${filters.to} 年`);
  document.querySelector('.range-ticks')!.innerHTML=`<span>${minYear}</span><span>1800</span><span>1900</span><span>${maxYear}</span>`;
}
function renderSelectionStatus(){
  const pinStatus=$('pin-status');
  pinStatus.hidden=!pinned;
  if(pinned){
    pinStatus.dataset.nodeId=pinned.id;
    $('pin-message').textContent=`已锁定 · ${pinned.name}${visibleIds.has(pinned.id)?'':'（当前视图未显示）'}`;
  }else{
    delete pinStatus.dataset.nodeId;
    $('pin-message').textContent='';
  }
  const detailPin=$('pin-detail');
  const detailPinned=!!selected&&selected.id===pinned?.id;
  detailPin.setAttribute('aria-pressed',String(detailPinned));
  detailPin.classList.toggle('is-active',detailPinned);
  detailPin.title=detailPinned?'解除当前星点锁定':'锁定当前星点';

  const notice=$('detail-visibility');
  notice.hidden=!selected||visibleIds.has(selected.id);
  if(!notice.hidden)notice.textContent=mode==='genealogy'&&selected?.kind==='theory'
    ? '学术谱系仅显示数学家，这项理论的详情已保留。'
    : '当前筛选隐藏了这颗星，调整学科或年代可重新显示。';
}
function setPinned(node:AtlasNode|null){
  pinned=node;
  observatory?.setPinned(node?.id??null);
  renderSelectionStatus();
}
function togglePin(id:string){
  const node=nodeMap.get(id);
  if(node)setPinned(pinned?.id===id?null:node);
}
function updateGraph(reframe=false){
  hideTooltip();
  const view=filterGraph(data,mode,filters) as {nodes:AtlasNode[],links:Relation[]};
  const previouslyVisible=visibleIds;
  visibleIds=new Set(view.nodes.map(n=>n.id));
  observatory?.setData(view.nodes,view.links,mode);
  $('view-caption').textContent=modes[mode].title;
  $('mode-description').textContent=modes[mode].description;
  $('visible-count').textContent=`${view.nodes.length} 星点 · ${view.links.length} 连线`;
  $('graph').dataset.view=mode;$('graph').dataset.nodeCount=String(view.nodes.length);$('graph').dataset.linkCount=String(view.links.length);
  $('genealogy-options').hidden=mode!=='genealogy';
  document.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach(button=>{const active=button.dataset.mode===mode;button.classList.toggle('is-active',active);button.setAttribute('aria-pressed',String(active));});
  if(!view.nodes.length){$('empty-state').innerHTML='<h2>这一片星空暂时安静</h2><p>当前学科与年代没有交集，请调整筛选。</p><button class="source-link" data-action="reset">恢复完整星图</button>';$('empty-state').hidden=false;}
  else if(graphFailed){renderFallback(view.nodes);}
  else $('empty-state').hidden=true;
  renderSelectionStatus();
  const target=[selected,pinned].find(node=>node&&visibleIds.has(node.id));
  if(target&&(reframe||!previouslyVisible.has(target.id)))observatory?.frameNode(target.id);
  else if(reframe)observatory?.resetCamera();
}
function setMode(next:ViewMode){if(mode===next)return;mode=next;hideTooltip();setRotation(false);updateGraph(true);}
function resetFilters(){filters.branches=new Set(branches.map(b=>b.id as BranchId));filters.from=minYear;filters.to=maxYear;filters.influences=filters.collaborators=true;$<HTMLInputElement>('include-influences').checked=true;$<HTMLInputElement>('include-collaborators').checked=true;renderBranches();renderRange();updateGraph(true);}
function hideTooltip(){$('node-tooltip').hidden=true;}
function tooltipPosition(){const t=$('node-tooltip');t.style.left=`${Math.max(12,Math.min(innerWidth-t.offsetWidth-16,mouse.x+18))}px`;t.style.top=`${Math.max(12,Math.min(innerHeight-t.offsetHeight-16,mouse.y+18))}px`;}
function hoverNode(node:AtlasNode|null){if(!node){hideTooltip();return;}const branch=branchById.get(node.branch)!;$('node-tooltip').innerHTML=`<strong>${escape(node.name)}</strong><span class="tooltip-en">${escape(node.nameEn)}</span><small>${years(node)} · ${branch.name}</small><small>点击进入${node.kind==='person'?'数学家':'理论'}详情</small>`;$('node-tooltip').hidden=false;tooltipPosition();}
function hoverLink(link:AtlasLink|null){if(!link){hideTooltip();return;}const s=nodeMap.get(endpointId(link.source)),t=nodeMap.get(endpointId(link.target));if(!s||!t)return;$('node-tooltip').innerHTML=`<strong>${escape(s.name)} · ${escape(t.name)}</strong><small>${escape(relationNames[link.type])} · ${escape(link.role)}</small><small>${link.verification==='wikidata'?'Wikidata 结构化记录':'文献与条目关联'}</small>`;$('node-tooltip').hidden=false;tooltipPosition();}

function section(title:string,links:{node:AtlasNode,role:string}[],emptyText='当前收录范围内暂无记录'){
  const unique=[...new Map(links.map(x=>[`${x.node.id}:${x.role}`,x])).values()];
  return `<section class="detail-section"><h3>${title}<span>${unique.length?unique.length:''}</span></h3>${unique.length?`<div class="relation-tags">${unique.map(({node,role})=>`<button type="button" class="relation-tag ${node.kind==='theory'?'theory-tag':''}" data-node="${escape(node.id)}" title="前往${escape(node.name)}" style="--branch-color:${branchById.get(node.branch)!.color}"><i class="branch-dot" aria-hidden="true"></i><span>${escape(node.name)}</span>${role?`<small>${escape(role)}</small>`:''}</button>`).join('')}</div>`:`<p class="empty-relations">${emptyText}</p>`}</section>`;
}
function relationsFor(node:AtlasNode){
  const edges=data.links.filter(l=>l.source===node.id||l.target===node.id);
  const group=(type:string,direction?:'in'|'out')=>edges.filter(l=>l.type===type&&(!direction||(direction==='in'?l.target===node.id:l.source===node.id))).map(l=>({node:nodeMap.get(l.source===node.id?l.target:l.source)!,role:l.role})).filter(v=>v.node);
  if(node.kind==='theory')return section('相关数学家',group('contribution'))+section('相关理论',group('theory-link'));
  return section('博士导师',group('advisor','in').map(v=>({...v,role:'导师'})))+section('博士学生',group('advisor','out').map(v=>({...v,role:'学生'})))+section('合作者与学术交流',group('collaborator'))+section('相关理论与成果',group('contribution'))+(group('influence').length?section('学术影响',group('influence').map(v=>({...v,role:edges.some(e=>e.type==='influence'&&e.source===v.node.id)?'影响来源':'受其影响'}))):'');
}
function formulaFor(node:AtlasNode):{formula:string;title:string;note:string}|null{
  if(node.formula)return{formula:node.formula,title:node.name,note:String(node.formulaNote||'代表性公式；适用条件与完整陈述见来源条目。')};
  const special:Record<string,{formula:string,title:string,note:string}>={
    euler:{formula:'e^{i\\pi}+1=0',title:'欧拉恒等式',note:'复指数函数在单位圆上的一个特殊值。'},
    gauss:{formula:'\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right)=(-1)^{\\frac{p-1}{2}\\frac{q-1}{2}}',title:'二次互反律',note:'p、q 是不同的奇素数，括号表示勒让德符号。'},
    riemann:{formula:'\\zeta(s)=\\prod_{p\\ {\\rm prime}}(1-p^{-s})^{-1}',title:'黎曼 ζ 函数',note:'欧拉乘积在 Re(s) > 1 时绝对收敛；黎曼研究其解析延拓与零点。'},
    galois:{formula:'[L:K]=|\\operatorname{Gal}(L/K)|',title:'伽罗瓦理论',note:'L/K 为有限伽罗瓦扩张。'},
    ramanujan:{formula:'\\frac1\\pi=\\frac{2\\sqrt2}{9801}\\sum_{n=0}^{\\infty}\\frac{(4n)!(1103+26390n)}{(n!)^4\\,396^{4n}}',title:'拉马努金的圆周率级数',note:'一种收敛极快的 1/π 级数。'}
  };
  if(special[node.id])return special[node.id];
  const work=data.links.find(l=>l.source===node.id&&l.type==='contribution'&&nodeMap.get(l.target)?.formula);
  if(work){const theory=nodeMap.get(work.target)!;return{formula:theory.formula!,title:theory.name,note:`关联主题：${work.role}。公式的假设与完整陈述见对应理论。`};}return null;
}
function renderDetail(node:AtlasNode){
  const branch=branchById.get(node.branch)!,formula=formulaFor(node);const degree=metrics.degree.get(node.id)||0,descendants=metrics.descendants.get(node.id)||0;
  $('detail-content').innerHTML=`<div class="detail-eyebrow" style="color:${branch.color}"><i class="branch-dot" style="--branch-color:${branch.color}"></i>${branch.name} <span>/ ${node.kind==='person'?'MATHEMATICIAN':'MATHEMATICAL IDEA'}</span></div><h2 class="detail-title">${escape(node.name)}</h2><p class="detail-subtitle">${escape(node.nameEn)}</p><div class="detail-meta"><span>${years(node)}</span>${node.country?`<span>${escape(node.country)}</span>`:''}</div><p class="detail-summary">${escape(node.summary)}</p>${formula?`<div class="formula-card"><div id="detail-formula"></div><small>${escape(formula.title)}</small></div><p class="formula-note">${escape(formula.note)}</p>`:''}<div class="detail-metrics"><span><strong>${degree}</strong>图中关联</span>${node.kind==='person'?`<span><strong>${descendants}</strong>收录的博士后代</span>`:''}</div>${relationsFor(node)}<section class="detail-section"><h3>原始条目与来源</h3><div class="source-links"><a class="source-link" href="${wikiUrl(node)}" target="_blank" rel="noopener noreferrer">${escape(node.wikiLinkLabel || 'Wikipedia 词条')} <span aria-hidden="true">↗</span></a>${node.qid?`<a class="source-link" href="https://www.wikidata.org/wiki/${escape(node.qid)}" target="_blank" rel="noopener noreferrer">Wikidata · ${escape(node.qid)}</a>`:''}</div><p class="provenance-note">博士师承与学术影响分别记录。相关理论中的“相关研究”表示研究主题关联。</p></section><button type="button" class="share-node source-link" data-action="share">复制此星点的链接</button>`;
  if(formula){try{katex.render(formula.formula,$('detail-formula'),{displayMode:true,throwOnError:true,trust:false,strict:'warn',output:'htmlAndMathml'});}catch{$('detail-formula').textContent=formula.formula;}}
  $('detail-content').scrollTop=0;
}
function selectNode(id:string,writeHash=true){
  const node=nodeMap.get(id);if(!node)return;
  let changed=false;if(mode==='genealogy'&&node.kind==='theory'){mode='concept';changed=true;}
  if(!filters.branches.has(node.branch)){filters.branches.add(node.branch);changed=true;}
  const year=nodeYear(node)!;if(year<filters.from){filters.from=year;changed=true;}if(year>filters.to){filters.to=year;changed=true;}
  if(changed){renderBranches();renderRange();updateGraph();toast('已调整筛选，显示所选星点。');}
  selected=node;renderDetail(node);$('detail-panel').hidden=false;$('detail-panel').dataset.nodeId=id;renderSelectionStatus();
  searchResults.hidden=true;search.setAttribute('aria-expanded','false');$('sidebar').classList.remove('is-open');$('mobile-filters').setAttribute('aria-expanded','false');
  hideTooltip();setRotation(false);observatory?.focus(id);
  if(writeHash)history.replaceState(null,'',`${location.pathname}${location.search}#${encodeURIComponent(id)}`);
}
function closeDetail(clearHash=true){selected=null;$('detail-panel').hidden=true;delete $('detail-panel').dataset.nodeId;observatory?.clearSelection();renderSelectionStatus();if(clearHash&&location.hash)history.replaceState(null,'',`${location.pathname}${location.search}`);}
function renderSearch(){
  results=searchNodes(data.nodes,search.value,10) as AtlasNode[];searchIndex=0;
  if(!search.value.trim()){searchResults.hidden=true;search.setAttribute('aria-expanded','false');return;}
  searchResults.innerHTML=results.length?results.map((node,i)=>`<button class="search-result ${i===0?'is-active':''}" id="search-option-${i}" role="option" aria-selected="${i===0}" type="button" data-node="${escape(node.id)}" style="--branch-color:${branchById.get(node.branch)!.color}"><i class="branch-dot" aria-hidden="true"></i><span class="result-text"><strong>${escape(node.name)}</strong><small>${escape(node.nameEn)} · ${node.born??node.year}</small></span><span class="result-type">${node.kind==='person'?'人物':'理论'}</span></button>`).join(''):'<div class="search-empty">未找到匹配的星点。<br />试试“黎曼”“Galois”或“类域论”。</div>';
  searchResults.hidden=false;search.setAttribute('aria-expanded','true');search.setAttribute('aria-activedescendant',results.length?'search-option-0':'');
}
function setSearchIndex(index:number){if(!results.length)return;searchIndex=(index+results.length)%results.length;searchResults.querySelectorAll<HTMLElement>('[role="option"]').forEach((e,i)=>{e.classList.toggle('is-active',i===searchIndex);e.setAttribute('aria-selected',String(i===searchIndex));});search.setAttribute('aria-activedescendant',`search-option-${searchIndex}`);$(`search-option-${searchIndex}`).scrollIntoView({block:'nearest'});}
function setRotation(on:boolean){rotate=on;observatory?.setRotation(on);$('toggle-rotation').setAttribute('aria-pressed',String(on));$('toggle-rotation').classList.toggle('is-active',on);$('toggle-rotation').setAttribute('aria-label',on?'暂停自动旋转':'开启自动旋转');}
function renderAbout(){
  const qids=data.nodes.filter(n=>n.qid).length,advisors=data.links.filter(l=>l.type==='advisor').length,verified=data.links.filter(l=>l.verification==='wikidata').length;
  $('about-content').innerHTML=`<p>这是一部可以漫游的数学思想地图。${data.nodes.filter(n=>n.kind==='person').length} 位数学家与 ${data.nodes.filter(n=>n.kind==='theory').length} 项理论，通过 ${data.links.length} 条有来源的关系相连。</p><h3>阅读星图</h3><p>球形代表数学家，八面体代表理论。颜色表示主要研究分支；数学家的工作往往跨越多个领域。悬停查看邻近星点，点击打开详情；详情标签可以继续漫游。</p><p>在学术谱系中，粒子沿博士导师至学生的方向流动。学术影响与合作可以分别关闭。时间轴以人物出生年、理论的代表性形成或发表年份定位。</p><h3>数据与尺度</h3><p>收录 ${advisors} 条博士师承；${verified} 条关系带有 Wikidata 核对记录。${qids} 个节点关联了 Wikidata 实体。人物条目、结构化关系与人工整理的成果关联保留来源；Wikidata 仍可能有缺漏。</p><p>星点大小与亮度来自本图中的关系数量、博士后代与成果数量，经对数压缩后映射。它用于阅读网络，不是数学家的学术排名，也不是 Erdős 数。</p><h3>操作与快捷键</h3><p>左键拖动旋转，滚轮缩放，右键拖动平移。右键点击星点或使用详情中的锁定按钮，可固定该星点及其相邻连线。左键可继续探索。再次右键同一星点或按 <kbd>Esc</kbd> 解除锁定。触屏单指旋转、双指缩放和平移。按 <kbd>/</kbd> 搜索；搜索支持中英文、去重音与轻微英文拼写误差。Shift 点击学科可单独查看该分支。</p><div class="source-links"><a class="source-link" href="./data.json" download="mathematical-constellations-data.json">下载完整数据 JSON</a><a class="source-link" href="https://www.wikidata.org/wiki/Property:P184" target="_blank" rel="noopener noreferrer">博士导师属性 P184</a><a class="source-link" href="https://mathgenealogy.org/" target="_blank" rel="noopener noreferrer">Mathematics Genealogy Project</a></div><p class="data-note">数据库内的空白关系表示本次未收录，不能推断该关系不存在。理论日期取代表性节点，不表示一项理论在一年内完成。</p>`;
}
function renderFallback(nodes:AtlasNode[]){$('empty-state').classList.add('fallback-state');$('empty-state').innerHTML=`<h2>以目录方式继续探索</h2><p>当前设备未能启用 WebGL。搜索、筛选与人物详情仍可使用。</p><div class="fallback-list">${nodes.slice(0,36).map(n=>`<button class="relation-tag" data-node="${escape(n.id)}">${escape(n.name)}</button>`).join('')}</div>`;$('empty-state').hidden=false;}

function sampleFrameRate(graph:HTMLElement){
  let previous=0;
  let intervals:number[]=[];
  function sample(time:number){
    if(previous)intervals.push(time-previous);
    previous=time;
    if(intervals.length===60){
      const elapsed=intervals.reduce((sum,interval)=>sum+interval,0);
      const sorted=intervals.slice().sort((a,b)=>a-b);
      graph.dataset.fps=(60000/elapsed).toFixed(1);
      graph.dataset.frameP95Ms=sorted[56].toFixed(1);
      intervals=[];
    }
    requestAnimationFrame(sample);
  }
  document.addEventListener('visibilitychange',()=>{previous=0;intervals=[];});
  requestAnimationFrame(sample);
}

function bindEvents(){
  document.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode as ViewMode)));
  $('branch-filters').addEventListener('click',e=>{const button=(e.target as Element).closest<HTMLButtonElement>('[data-branch]');if(!button)return;const branch=button.dataset.branch as BranchId;if((e as MouseEvent).shiftKey)filters.branches=new Set([branch]);else if(filters.branches.has(branch))filters.branches.delete(branch);else filters.branches.add(branch);renderBranches();updateGraph();});
  $('collapse-filters').addEventListener('click',()=>{const collapsed=$('branch-filters').hidden; $('branch-filters').hidden=!collapsed;$('collapse-filters').setAttribute('aria-expanded',String(collapsed));$('collapse-filters').setAttribute('aria-label',collapsed?'折叠学科筛选':'展开学科筛选');});
  $('mobile-filters').addEventListener('click',()=>{const on=$('sidebar').classList.toggle('is-open');$('mobile-filters').setAttribute('aria-expanded',String(on));if(on)search.focus();});
  const rangeChanged=(side:'min'|'max')=>{const a=Number(inputMin.value),b=Number(inputMax.value);if(side==='min')filters.from=Math.min(a,b);else filters.to=Math.max(b,a);renderRange();clearTimeout(filterTimer);filterTimer=setTimeout(()=>updateGraph(),80);};
  inputMin.addEventListener('input',()=>rangeChanged('min'));inputMax.addEventListener('input',()=>rangeChanged('max'));
  $('reset-filters').addEventListener('click',resetFilters);$('include-influences').addEventListener('change',e=>{filters.influences=(e.target as HTMLInputElement).checked;updateGraph();});$('include-collaborators').addEventListener('change',e=>{filters.collaborators=(e.target as HTMLInputElement).checked;updateGraph();});
  search.setAttribute('role','combobox');search.setAttribute('aria-expanded','false');search.addEventListener('input',renderSearch);search.addEventListener('focus',()=>{if(search.value)renderSearch();});
  search.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();setSearchIndex(searchIndex+1);}else if(e.key==='ArrowUp'){e.preventDefault();setSearchIndex(searchIndex-1);}else if(e.key==='Enter'&&results[searchIndex]){e.preventDefault();selectNode(results[searchIndex].id);}});
  document.addEventListener('click',e=>{const target=e.target as Element;const node=target.closest<HTMLElement>('[data-node]');if(node){selectNode(node.dataset.node!);return;}if(!target.closest('#sidebar')){searchResults.hidden=true;search.setAttribute('aria-expanded','false');}const action=target.closest<HTMLElement>('[data-action]')?.dataset.action;if(action==='reset')resetFilters();if(action==='share'&&selected){navigator.clipboard.writeText(location.href).then(()=>toast('已复制星点链接。')).catch(()=>toast('可直接复制地址栏中的星点链接。'));}});
  document.addEventListener('keydown',e=>{
    const typing=e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement;
    if(e.key==='/'&&!typing&&!dialog.open){e.preventDefault();$('sidebar').classList.add('is-open');$('mobile-filters').setAttribute('aria-expanded','true');search.focus();}
    if(e.key!=='Escape'||dialog.open||e.repeat)return;
    if(pinned){e.preventDefault();setPinned(null);return;}
    if(!searchResults.hidden){searchResults.hidden=true;search.setAttribute('aria-expanded','false');search.blur();}
    else closeDetail();
    $('sidebar').classList.remove('is-open');$('mobile-filters').setAttribute('aria-expanded','false');
  });
  document.addEventListener('pointermove',e=>{mouse={x:e.clientX,y:e.clientY};if(!$('node-tooltip').hidden)tooltipPosition();});
  $('close-detail').addEventListener('click',()=>closeDetail());$('zoom-in').addEventListener('click',()=>observatory?.zoom(.76));$('zoom-out').addEventListener('click',()=>observatory?.zoom(1.32));$('reset-camera').addEventListener('click',()=>{closeDetail();setRotation(false);observatory?.resetCamera();});
  $('pin-detail').addEventListener('click',()=>{if(selected)togglePin(selected.id);});
  $('unlock-pin').addEventListener('click',()=>{
    setPinned(null);
    (selected?$('pin-detail'):document.querySelector<HTMLButtonElement>('[data-mode][aria-pressed="true"]'))?.focus();
  });
  $('toggle-rotation').addEventListener('click',()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches){toast('已遵循设备的“减少动态效果”设置。');return;}setRotation(!rotate);});
  $('toggle-labels').addEventListener('click',()=>{showLabels=!showLabels;observatory?.setLabels(showLabels);$('toggle-labels').setAttribute('aria-pressed',String(showLabels));$('toggle-labels').classList.toggle('is-active',showLabels);$('toggle-labels').setAttribute('aria-label',showLabels?'隐藏节点名称':'显示节点名称');});
  $('random-node').addEventListener('click',()=>{const visible=filterGraph(data,mode,filters).nodes;if(!visible.length)return toast('请先选择一个学科或扩大年代范围。');selectNode(visible[Math.floor(Math.random()*visible.length)].id);});
  $('open-about').addEventListener('click',()=>dialog.showModal());$('close-about').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const box=dialog.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();}});
  window.addEventListener('hashchange',()=>{const id=decodeURIComponent(location.hash.slice(1));if(id)selectNode(id,false);else closeDetail(false);});
  $('graph').addEventListener('observatory-lost',()=>{graphFailed=true;toast('图形上下文中断；可继续使用搜索与详情。');updateGraph();});
  window.addEventListener('pagehide',event=>{if(!event.persisted)observatory?.destroy();});
}

async function boot(){
  // The checked-in data.js is complete; an exported or refreshed JSON can replace it.
  try{const response=await fetch(new URL('./data.json',document.baseURI),{signal:AbortSignal.timeout(4500)});if(response.ok){const external=await response.json() as AtlasData;const ids=new Set(external.nodes.map(n=>n.id));if(external.nodes.length>=400&&ids.size===external.nodes.length&&external.links.every(l=>ids.has(l.source)&&ids.has(l.target)))data=external;}}catch{ /* The fully bundled preset remains available offline. */ }
  nodeMap=new Map(data.nodes.map(n=>[n.id,n]));metrics=graphMetrics(data);
  minYear=Math.min(1700,...data.nodes.map(n=>nodeYear(n)??1700));maxYear=Math.max(2026,...data.nodes.map(n=>nodeYear(n)??2026));
  filters={branches:new Set(branches.map(b=>b.id as BranchId)),from:minYear,to:maxYear,influences:true,collaborators:true};
  updateCounts();renderBranches();renderRange();renderAbout();bindEvents();
  const callbacks:GraphCallbacks={onNode:n=>selectNode(n.id),onPin:n=>togglePin(n.id),onHover:hoverNode,onLinkHover:hoverLink,onBackground:()=>{hideTooltip();searchResults.hidden=true;}};
  try{observatory=new Observatory($('graph'),data.nodes,metrics,callbacks);$('graph').dataset.renderer='webgl';}catch(error){console.warn('WebGL unavailable; using perspective Canvas renderer.',error);try{observatory=new CanvasObservatory($('graph'),data.nodes,metrics,callbacks);$('graph').dataset.renderer='canvas-perspective';}catch(fallbackError){console.error('Rendering unavailable:',fallbackError);graphFailed=true;}}
  updateGraph();observatory?.resetCamera(false);$('loading-screen').hidden=true;
  const initial=decodeURIComponent(location.hash.slice(1));if(nodeMap.has(initial))selectNode(initial,false);
  if(new URLSearchParams(location.search).get('diagnostics')==='1')sampleFrameRate($('graph'));
}
boot().catch(error=>{console.error(error);$('loading-status').textContent='星图未能载入，请刷新页面重试。';});
