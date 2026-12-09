import { forceSimulation, forceManyBody, forceLink, forceX, forceY, forceZ } from 'd3-force-3d';
import { branches, branchById, endpointId } from './catalog.js';
import { focusPoint, primaryHighlight, type GraphCallbacks } from './interaction';
import type { AtlasNode, AtlasLink, Relation, ViewMode } from './types';

type Vec={x:number;y:number;z:number};
type Point={x:number;y:number};
type Projected={x:number;y:number;z:number;scale:number};
const centers=[[-230,145,30],[-30,200,-100],[240,95,15],[220,-135,65],[-20,-175,-45],[-230,-100,80],[-340,55,-90],[40,0,-170]];
const featured=new Set(['euler','gauss','riemann','hilbert','galois','noether','poincare','grothendieck','serre','tao','ramanujan','godel','kolmogorov','cauchy','cantor','atiyah','turing','weil','langlands','erdos','mirzakhani','scholze']);
function hash(text:string){let h=37;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;}
function random(seed:number){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
function rgba(hex:string,a:number){const n=parseInt(hex.substring(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`;}
function smooth(t:number){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
/** A genuine perspective projection of the same 3D force graph, for devices without WebGL. */
export class CanvasObservatory {
  private canvas:HTMLCanvasElement;
  private ctx:CanvasRenderingContext2D;
  private nodeMap:Map<string,AtlasNode>;
  private nodes:AtlasNode[]=[];
  private links:AtlasLink[]=[];
  private projected=new Map<string,Projected>();
  private neighbors=new Map<string,Set<string>>();
  private simulation:any;
  private mode:ViewMode='concept';
  private selected:string|null=null;
  private pinned:string|null=null;
  private hovered:string|null=null;
  private hoveredLink:AtlasLink|null=null;
  private active:string|null=null;
  private labels=true;
  private rotation=false;
  private yaw=-.13;
  private pitch=.08;
  private distance=980;
  private target:Vec={x:0,y:0,z:0};
  private pan={x:0,y:0};
  private offset={x:0,y:0};
  private width=0;
  private height=0;
  private frame=0;
  private lastTime=0;
  private pointer: {id:number;x:number;y:number;startX:number;startY:number;button:number;moved:boolean}|null=null;
  private touchPoints=new Map<number,{x:number,y:number}>();
  private pinchDistance=0;
  private pinchCenter:{x:number;y:number}|null=null;
  private reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  private flight:{start:number;duration:number;from:Vec;to:Vec;fromDistance:number;toDistance:number;fromOffset:Point;toOffset:Point}|null=null;
  private observer:ResizeObserver;
  private stars:{x:number;y:number;r:number;a:number}[]=[];
  constructor(private element:HTMLElement,nodes:AtlasNode[],private metrics:{degree:Map<string,number>;descendants:Map<string,number>;works:Map<string,number>},private callbacks:GraphCallbacks){
    element.replaceChildren();this.canvas=document.createElement('canvas');this.canvas.setAttribute('aria-hidden','true');this.canvas.style.touchAction='none';element.append(this.canvas);this.ctx=this.canvas.getContext('2d',{alpha:true})!;if(!this.ctx)throw new Error('Canvas 2D unavailable');
    this.nodeMap=new Map(nodes.map(n=>[n.id,{...n}]));
    const rnd=random(1707);this.stars=Array.from({length:650},()=>({x:rnd(),y:rnd(),r:.3+rnd()*.7,a:.12+rnd()*.33}));
    this.observer=new ResizeObserver(()=>{this.width=element.clientWidth;this.height=element.clientHeight;const ratio=Math.min(devicePixelRatio,1.7);this.canvas.width=this.width*ratio;this.canvas.height=this.height*ratio;this.canvas.style.width=`${this.width}px`;this.canvas.style.height=`${this.height}px`;this.ctx.setTransform(ratio,0,0,ratio,0,0);if(this.selected)this.frameNode(this.selected);});this.observer.observe(element);
    this.bind();this.tick(performance.now());
  }
  private anchor(n:AtlasNode):Vec{const i=branches.findIndex(b=>b.id===n.branch),r=random(hash(n.id));if(this.mode==='timeline')return{x:((n.born??n.year??1900)-1880)*3.1,y:(3.5-i)*60+(r()-.5)*36,z:(r()-.5)*110};if(this.mode==='genealogy')return{x:(i-3.5)*83+(r()-.5)*100,y:(1900-(n.born??1900))*2.2,z:(r()-.5)*230};const c=centers[i],a=r()*Math.PI*2,z=r()*2-1,rad=30+Math.pow(r(),.55)*103;return{x:c[0]+Math.cos(a)*Math.sqrt(1-z*z)*rad,y:c[1]+Math.sin(a)*Math.sqrt(1-z*z)*rad*.8,z:c[2]+z*rad*.9};}
  setData(nodes:AtlasNode[],links:Relation[],mode:ViewMode){const changed=mode!==this.mode;this.mode=mode;this.simulation?.stop();this.nodes=nodes.map(n=>this.nodeMap.get(n.id)!);this.links=links.map(e=>({...e}));this.neighbors=new Map(this.nodes.map(n=>[n.id,new Set()]));for(const l of this.links){this.neighbors.get(endpointId(l.source))?.add(endpointId(l.target));this.neighbors.get(endpointId(l.target))?.add(endpointId(l.source));}for(const n of this.nodes){if(changed||n.x===undefined)Object.assign(n,this.anchor(n),{vx:0,vy:0,vz:0});}
    this.simulation=forceSimulation(this.nodes,3).force('charge',forceManyBody().strength(-18)).force('link',forceLink(this.links).id((n:AtlasNode)=>n.id).distance(48).strength(.025)).force('x',forceX((n:AtlasNode)=>this.anchor(n).x).strength(.09)).force('y',forceY((n:AtlasNode)=>this.anchor(n).y).strength(.09)).force('z',forceZ((n:AtlasNode)=>this.anchor(n).z).strength(.09)).alphaDecay(.035).velocityDecay(.58).stop();
    this.simulation.tick(75);this.hovered=null;this.hoveredLink=null;this.updateHighlight();
  }
  private centerX(){return this.element.clientWidth*(this.element.clientWidth>900?.59:.5);}
  private projectPoint(p:Vec):Projected{const x=p.x-this.target.x,y=p.y-this.target.y,z=p.z-this.target.z;const xx=x*Math.cos(this.yaw)-z*Math.sin(this.yaw),zz=x*Math.sin(this.yaw)+z*Math.cos(this.yaw),yy=y*Math.cos(this.pitch)-zz*Math.sin(this.pitch),depth=y*Math.sin(this.pitch)+zz*Math.cos(this.pitch);const scale=Math.min(5,this.height*.96/Math.max(70,this.distance+depth));const cx=this.width*(this.width>900?.59:.5)+this.offset.x;return{x:cx+xx*scale+this.pan.x,y:this.height*.5+this.offset.y-yy*scale+this.pan.y,z:depth,scale};}
  project(id:string){const n=this.nodeMap.get(id);return n?this.projectPoint({x:n.x||0,y:n.y||0,z:n.z||0}):null;}
  private radius(n:AtlasNode){return(n.kind==='person'?1.4:2.4)+Math.log2(1+(this.metrics.degree.get(n.id)||0))*.4+Math.log2(1+(this.metrics.descendants.get(n.id)||0))*.12;}
  private draw(time:number){const c=this.ctx;c.clearRect(0,0,this.width,this.height);c.save();for(const star of this.stars){c.fillStyle=`rgba(185,201,225,${star.a})`;c.beginPath();c.arc(star.x*this.width,star.y*this.height,star.r,0,Math.PI*2);c.fill();}
    this.projected.clear();for(const n of this.nodes)this.projected.set(n.id,this.projectPoint({x:n.x||0,y:n.y||0,z:n.z||0}));
    const active=this.active,near=active?this.neighbors.get(active):null;
    // Faint orbital ellipses make depth readable without becoming a competing grid.
    c.strokeStyle='rgba(127,153,182,.045)';c.lineWidth=.7;for(let i=0;i<3;i++){c.beginPath();c.ellipse(this.width*.58,this.height*.53,Math.min(this.width*.34,480)+i*20,this.height*.29,(-.2+i*.21),0,Math.PI*2);c.stroke();}
    if(this.mode==='timeline'){for(let year=1700;year<=2050;year+=50){const x=(year-1880)*3.1,a=this.projectPoint({x,y:-235,z:-65}),b=this.projectPoint({x,y:240,z:-65});c.strokeStyle='rgba(146,163,184,.16)';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.font='16px Georgia,serif';c.fillStyle='#a99d83';c.textAlign='center';c.fillText(String(year),a.x,a.y+23);}}
    for(const link of this.links){const sid=endpointId(link.source),tid=endpointId(link.target),a=this.projected.get(sid),b=this.projected.get(tid);if(!a||!b)continue;const focused=!!active&&(sid===active||tid===active);const source=this.nodeMap.get(sid)!;const color=branchById.get(source.branch)!.color;const opacity=active?(focused?.88:.035):this.mode==='genealogy'?.31:link.type==='theory-link'?.2:.18;c.strokeStyle=rgba(color,opacity);c.lineWidth=focused?1.65:.65;if(link.type==='influence')c.setLineDash([3,4]);else if(link.type==='collaborator')c.setLineDash([1,3]);else c.setLineDash([]);c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke();c.setLineDash([]);
      if(!this.reducedMotion&&(this.mode==='genealogy'&&link.type==='advisor'&&(!active||focused)||focused&&link.type==='contribution')){const t=(time*.00013+(hash(sid+tid)%100)/100)%1;c.fillStyle=rgba(color,.9);c.shadowColor=color;c.shadowBlur=5;c.beginPath();c.arc(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,focused?1.7:1.1,0,Math.PI*2);c.fill();c.shadowBlur=0;}
    }
    const ordered=[...this.nodes].sort((a,b)=>this.projected.get(b.id)!.z-this.projected.get(a.id)!.z);
    const labelBoxes:{x:number;y:number;w:number;h:number}[]=[];
    for(const n of ordered){const p=this.projected.get(n.id)!;if(p.x<-50||p.x>this.width+50||p.y<-50||p.y>this.height+50)continue;const isActive=active===n.id,neighbor=near?.has(n.id),dim=!!active&&!isActive&&!neighbor;const probe=!!this.pinned&&active===this.pinned&&(n.id===this.hovered||n.id===this.selected);const color=branchById.get(n.branch)!.color;const r=Math.max(1.2,Math.min(12,this.radius(n)*p.scale))*(isActive?1.25:1);c.globalAlpha=dim?(probe?.5:.16):1;const halo=c.createRadialGradient(p.x,p.y,0,p.x,p.y,r*5);halo.addColorStop(0,rgba(color,isActive?.55:.3));halo.addColorStop(.18,rgba(color,.2));halo.addColorStop(.4,rgba(color,.045));halo.addColorStop(1,rgba(color,0));c.fillStyle=halo;c.beginPath();c.arc(p.x,p.y,r*5,0,Math.PI*2);c.fill();
      if(n.kind==='person'){const gradient=c.createRadialGradient(p.x-r*.3,p.y-r*.3,0,p.x,p.y,r);gradient.addColorStop(0,'#fff5df');gradient.addColorStop(.3,color);gradient.addColorStop(1,rgba(color,.65));c.fillStyle=gradient;c.beginPath();c.arc(p.x,p.y,r,0,Math.PI*2);c.fill();}else{c.fillStyle=rgba(color,.5);c.strokeStyle=color;c.lineWidth=.9;c.beginPath();c.moveTo(p.x,p.y-r*1.35);c.lineTo(p.x+r,p.y);c.lineTo(p.x,p.y+r*1.35);c.lineTo(p.x-r,p.y);c.closePath();c.fill();c.stroke();c.strokeStyle=rgba(color,.6);c.beginPath();c.moveTo(p.x-r,p.y);c.lineTo(p.x+r,p.y);c.moveTo(p.x,p.y-r*1.35);c.lineTo(p.x,p.y+r*1.35);c.stroke();}
      if(isActive){c.strokeStyle=rgba(color,.7);c.lineWidth=.8;c.beginPath();c.arc(p.x,p.y,r+6,0,Math.PI*2);c.stroke();}
      c.globalAlpha=1;
      if(this.labels&&(isActive||neighbor||probe||(!active&&featured.has(n.id)))){const text=n.kind==='person'?n.nameEn.split(' ').slice(n.nameEn.length>25?-2:0).join(' '):n.name;c.font=`${isActive?'500':'400'} ${isActive?15:12}px Georgia,"Noto Serif SC",serif`;const tw=c.measureText(text).width;const box={x:p.x-tw/2,y:p.y+r+7,w:tw,h:16};const collides=labelBoxes.some(b=>box.x<b.x+b.w+6&&box.x+box.w+6>b.x&&box.y<b.y+b.h+3&&box.y+box.h+3>b.y);if(!collides||isActive){c.textAlign='center';c.fillStyle=isActive?'#e9dfcb':neighbor?'#c5cad2':'#9caabb';c.shadowColor='#07090e';c.shadowBlur=5;c.fillText(text,p.x,box.y+12);c.shadowBlur=0;labelBoxes.push(box);}}
    }
    if(this.labels&&this.mode==='concept'&&!active){branches.forEach((branch,i)=>{if(!this.nodes.some(n=>n.branch===branch.id))return;const center=centers[i],p=this.projectPoint({x:center[0],y:center[1]+120,z:center[2]});if(p.x<320||p.y<195||p.x>this.width-90||p.y>this.height-150)return;c.textAlign='center';c.fillStyle=rgba(branch.color,.72);c.font='italic 19px Georgia,serif';c.fillText(branch.nameEn,p.x,p.y);c.font='12px "Noto Sans SC",sans-serif';c.fillStyle='rgba(160,175,194,.6)';c.fillText(branch.name,p.x,p.y+22);});}
    c.restore();
  }
  private tick=(time:number)=>{
    this.frame=requestAnimationFrame(this.tick);
    if(document.hidden)return;
    const dt=Math.min(40,time-this.lastTime);
    this.lastTime=time;
    if(this.rotation&&!this.reducedMotion&&!this.pointer)this.yaw+=dt*.000025;
    if(this.flight){
      const {duration,start,from,to,fromDistance,toDistance,fromOffset,toOffset}=this.flight;
      const t=duration?Math.max(0,Math.min(1,(time-start)/duration)):1,k=smooth(t);
      this.target={x:from.x+(to.x-from.x)*k,y:from.y+(to.y-from.y)*k,z:from.z+(to.z-from.z)*k};
      this.distance=fromDistance+(toDistance-fromDistance)*k;
      this.offset={x:fromOffset.x+(toOffset.x-fromOffset.x)*k,y:fromOffset.y+(toOffset.y-fromOffset.y)*k};
      if(t===1)this.flight=null;
    }
    this.draw(time);
  };
  private pick(x:number,y:number){let best:AtlasNode|null=null,min=16;for(const n of this.nodes){const p=this.projected.get(n.id);if(!p)continue;const d=Math.hypot(p.x-x,p.y-y);const limit=Math.max(8,this.radius(n)*p.scale+5);if(d<limit&&d<min){min=d;best=n;}}return best;}
  private pickLink(x:number,y:number){
    let closest:AtlasLink|null=null;
    let nearest=5;
    for(const link of this.links){
      const a=this.projected.get(endpointId(link.source));
      const b=this.projected.get(endpointId(link.target));
      if(!a||!b)continue;
      const dx=b.x-a.x,dy=b.y-a.y,lengthSquared=dx*dx+dy*dy;
      if(!lengthSquared)continue;
      const t=Math.max(0,Math.min(1,((x-a.x)*dx+(y-a.y)*dy)/lengthSquared));
      const d=Math.hypot(x-a.x-t*dx,y-a.y-t*dy);
      if(d<nearest){closest=link;nearest=d;}
    }
    return closest;
  }

  private updateHighlight(){
    this.active=primaryHighlight(this.neighbors,this.pinned,this.hovered,this.selected);
    if(this.active)this.element.dataset.highlightId=this.active;
    else delete this.element.dataset.highlightId;
  }

  private probeAt(x:number,y:number){
    const picked=this.pick(x,y);
    const hovered=picked?.id??null;
    if(hovered!==this.hovered){
      this.hovered=hovered;
      this.updateHighlight();
      this.callbacks.onHover(picked);
      this.canvas.style.cursor=picked?'pointer':'grab';
    }
    const link=picked?null:this.pickLink(x,y);
    if(link!==this.hoveredLink){
      this.hoveredLink=link;
      if(!picked)this.callbacks.onLinkHover(link);
    }
  }

  private bind(){
    this.canvas.addEventListener('contextmenu',e=>e.preventDefault());
    this.canvas.addEventListener('pointerdown',e=>{
      this.flight=null;
      this.canvas.setPointerCapture(e.pointerId);
      this.touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});
      this.pointer={id:e.pointerId,x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,button:e.button,moved:false};
      if(this.touchPoints.size===2){
        const [a,b]=[...this.touchPoints.values()];
        this.pinchDistance=Math.hypot(a.x-b.x,a.y-b.y);
        this.pinchCenter={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
        this.pointer.moved=true;
      }
    });
    this.canvas.addEventListener('pointermove',e=>{
      if(this.touchPoints.has(e.pointerId))this.touchPoints.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(this.touchPoints.size===2){
        const [a,b]=[...this.touchPoints.values()],dist=Math.hypot(a.x-b.x,a.y-b.y),center={x:(a.x+b.x)/2,y:(a.y+b.y)/2};
        if(this.pinchDistance>0&&dist>0)this.distance=Math.max(90,Math.min(2400,this.distance*this.pinchDistance/dist));
        if(this.pinchCenter){this.pan.x+=center.x-this.pinchCenter.x;this.pan.y+=center.y-this.pinchCenter.y;}
        this.pinchCenter=center;this.pinchDistance=dist;
        if(this.pointer)this.pointer.moved=true;
        return;
      }
      const pointer=this.pointer;
      if(pointer?.id===e.pointerId){
        pointer.moved=pointer.moved||Math.hypot(e.clientX-pointer.startX,e.clientY-pointer.startY)>4;
        if(!pointer.moved)return;
        const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
        if(pointer.button===2||e.shiftKey){this.pan.x+=dx;this.pan.y+=dy;}
        else{this.yaw+=dx*.004;this.pitch=Math.max(-1.3,Math.min(1.3,this.pitch+dy*.004));}
        pointer.x=e.clientX;pointer.y=e.clientY;
        return;
      }
      this.probeAt(e.clientX,e.clientY);
    });
    const end=(e:PointerEvent)=>{
      this.touchPoints.delete(e.pointerId);
      this.pinchDistance=0;this.pinchCenter=null;
      const pointer=this.pointer;
      if(pointer?.id!==e.pointerId)return;
      this.pointer=null;
      if(pointer.moved||e.type!=='pointerup')return;
      const picked=this.pick(e.clientX,e.clientY);
      if(pointer.button===2&&picked)this.callbacks.onPin(picked);
      if(pointer.button===0){
        if(picked)this.callbacks.onNode(picked);
        else this.callbacks.onBackground();
      }
    };
    this.canvas.addEventListener('pointerup',end);
    this.canvas.addEventListener('pointercancel',end);
    this.canvas.addEventListener('pointerleave',()=>{
      if(this.pointer)return;
      this.hovered=null;this.hoveredLink=null;this.updateHighlight();this.callbacks.onHover(null);
    });
    this.canvas.addEventListener('wheel',e=>{e.preventDefault();this.flight=null;this.distance=Math.max(90,Math.min(2400,this.distance*Math.exp(e.deltaY*.001)));},{passive:false});
  }
  private fly(to:Vec,distance:number,duration=1050,offset?:Point){
    const fromOffset={x:this.offset.x+this.pan.x,y:this.offset.y+this.pan.y};
    this.flight={start:performance.now(),duration:this.reducedMotion?0:duration,from:{...this.target},to,fromDistance:this.distance,toDistance:distance,fromOffset,toOffset:offset??fromOffset};
    this.offset=fromOffset;
    this.pan={x:0,y:0};
  }
  focus(id:string){this.selected=id;this.hovered=null;this.hoveredLink=null;this.rotation=false;this.updateHighlight();this.frameNode(id);}
  frameNode(id:string){
    if(!this.neighbors.has(id))return;
    const node=this.nodeMap.get(id)!;
    const {x,y}=focusPoint(this.element);
    this.fly({x:node.x||0,y:node.y||0,z:node.z||0},330,1050,{x:x-this.centerX(),y:y-this.element.clientHeight/2});
  }
  setPinned(id:string|null){this.pinned=id;this.updateHighlight();}
  clearSelection(){this.selected=null;this.hovered=null;this.hoveredLink=null;this.updateHighlight();}
  setLabels(value:boolean){this.labels=value;}
  setRotation(value:boolean){this.rotation=value;}
  zoom(factor:number){this.fly(this.target,Math.max(90,Math.min(2400,this.distance*factor)),400);}
  resetCamera(animated=true){this.rotation=false;this.yaw=-.13;this.pitch=.08;this.fly({x:0,y:0,z:0},(this.mode==='timeline'?1100:980)*Math.max(1,700/(this.width||this.element.clientWidth)),animated?1000:0,{x:0,y:0});}
  getVisibleIds(){return this.nodes.map(n=>n.id);}
  destroy(){cancelAnimationFrame(this.frame);this.observer.disconnect();this.simulation?.stop();this.canvas.remove();}
}
