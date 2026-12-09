import ForceGraph3D, { type ForceGraph3DInstance } from '3d-force-graph';
import * as THREE from 'three';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { branchById, branches, endpointId } from './catalog.js';
import { focusPoint, primaryHighlight, type GraphCallbacks } from './interaction';
import type { AtlasNode, AtlasLink, Relation, ViewMode, BranchId } from './types';

type Vec = { x: number; y: number; z: number };
type CameraFlight = { start:number; duration:number; from:Vec; to:Vec; fromTarget:Vec; target:Vec; anchor?: {node:AtlasNode; origin:Vec} };
type Visual = { group: THREE.Group; body: THREE.Mesh; halo: THREE.Sprite; label?: HTMLSpanElement; radius: number };
type LabelBox = { left: number; right: number; top: number; bottom: number };
type Orbit = { target: THREE.Vector3; autoRotate: boolean; autoRotateSpeed: number; enableDamping: boolean; dampingFactor: number; minDistance: number; maxDistance: number; addEventListener: (event: string, callback: () => void) => void; };
const C = [[-220,145,40],[-40,210,-90],[235,95,0],[210,-135,70],[-10,-180,-60],[-240,-100,70],[-350,65,-90],[30,5,-170]];
const featured = new Set(['euler','gauss','riemann','hilbert','galois','noether','poincare','grothendieck','serre','tao','ramanujan','godel','kolmogorov','lebesgue','cauchy','cantor','atiyah','turing','weil','langlands','erdos','mirzakhani','thurston','scholze']);
function hash(text: string) { let h = 2166136261; for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; }
function random(seed: number) { return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }; }
function rgba(hex: string, opacity: number) { const n = parseInt(hex.slice(1),16); return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${opacity})`; }
function ease(t: number) { return t < .5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2; }
function mix(a: Vec, b: Vec, t: number): Vec { return { x:a.x+(b.x-a.x)*t, y:a.y+(b.y-a.y)*t, z:a.z+(b.z-a.z)*t }; }
function glowTexture(): THREE.CanvasTexture {
  const c=document.createElement('canvas'); c.width=c.height=128;
  const x=c.getContext('2d')!; const gradient=x.createRadialGradient(64,64,0,64,64,64);
  gradient.addColorStop(0,'rgba(255,255,255,.95)'); gradient.addColorStop(.1,'rgba(255,255,255,.62)'); gradient.addColorStop(.3,'rgba(255,255,255,.17)'); gradient.addColorStop(.65,'rgba(255,255,255,.025)'); gradient.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=gradient; x.fillRect(0,0,128,128); return new THREE.CanvasTexture(c);
}
function makeText(text: string, color='#c1c8d3', subtext=''): THREE.Sprite {
  const canvas=document.createElement('canvas'); const ctx=canvas.getContext('2d')!;
  canvas.width=768; canvas.height=subtext?148:94;
  ctx.font='400 39px Georgia, "Times New Roman", serif'; ctx.fillStyle=color; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText(text,384,subtext?49:47,730);
  if(subtext){ ctx.font='400 26px "Noto Sans SC", sans-serif'; ctx.fillStyle='#aeb9c9';ctx.fillText(subtext,384,107,730); }
  const texture=new THREE.CanvasTexture(canvas); texture.colorSpace=THREE.SRGBColorSpace;
  const material=new THREE.SpriteMaterial({map:texture,transparent:true,depthWrite:false,depthTest:false,toneMapped:false});
  const sprite=new THREE.Sprite(material); sprite.scale.set(canvas.width*.055,canvas.height*.055,1); sprite.renderOrder=5; return sprite;
}

export class Observatory {
  graph: ForceGraph3DInstance<AtlasNode, AtlasLink>;
  private visuals=new Map<string,Visual>();
  private nodeMap: Map<string,AtlasNode>;
  private visibleNodes: AtlasNode[]=[];
  private visibleLinks: AtlasLink[]=[];
  private adjacency=new Map<string,Set<string>>();
  private mode: ViewMode='concept';
  private selected: string|null=null;
  private pinned: string|null=null;
  private hovered: string|null=null;
  private active: string|null=null;
  private pointerOverGraph=false;
  private labels=true;
  private rotating=false;
  private reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  private haloTexture=glowTexture();
  private sphereGeometry=new THREE.SphereGeometry(1,12,10);
  private theoryGeometry=new THREE.OctahedronGeometry(1,0);
  private focusRing=new THREE.Mesh(new THREE.RingGeometry(1.65,1.68,64),new THREE.MeshBasicMaterial({transparent:true,opacity:.75,side:THREE.DoubleSide,depthWrite:false}));
  private timelineGroup=new THREE.Group();
  private animation=0;
  private needsHighlight=false;
  private fly: CameraFlight|null=null;
  private resizeObserver: ResizeObserver;
  private bloom: UnrealBloomPass;
  private labelLayer: HTMLElement;
  private nodeLabels: { node: AtlasNode; visual: Visual }[]=[];
  private labelPoint=new THREE.Vector3();
  private hitSphere=new THREE.Sphere();
  private hitPoint=new THREE.Vector3();
  private hitDepth=new THREE.Vector3();
  private clusterLabels=new Map<BranchId,HTMLElement>();

  constructor(private element:HTMLElement, nodes:AtlasNode[], private metrics:{degree:Map<string,number>;descendants:Map<string,number>;works:Map<string,number>}, callbacks:GraphCallbacks) {
    this.nodeMap=new Map(nodes.map(n=>[n.id,{...n}]));
    this.graph=new ForceGraph3D(element,{controlType:'orbit',rendererConfig:{antialias:true,alpha:true,powerPreference:'high-performance'}}) as unknown as ForceGraph3DInstance<AtlasNode,AtlasLink>;
    const isGraphClick=(event:MouseEvent)=>element.contains(document.elementFromPoint(event.clientX,event.clientY));
    this.graph.backgroundColor('#00000000').showNavInfo(false).nodeLabel('').linkLabel('').enableNodeDrag(false).enablePointerInteraction(false)
      .nodeThreeObject(n=>this.createNode(n)).linkOpacity(1).linkWidth(l=>this.edgeFocused(l)?.85:0).linkHoverPrecision(2.1)
      .linkColor(l=>this.linkColor(l)).linkCurvature(l=>l.type==='collaborator'?.13:l.type==='influence'?.08:.025)
      .linkDirectionalParticles(l=>this.particles(l)).linkDirectionalParticleWidth(.8).linkDirectionalParticleSpeed(.003)
      .linkDirectionalParticleColor(l=>branchById.get(this.nodeMap.get(endpointId(l.target))!.branch)?.color||'#d6c29b')
      .linkDirectionalArrowLength(l=>this.mode==='genealogy' && l.type==='advisor'?2.2:0)
      .linkDirectionalArrowRelPos(.94).linkDirectionalArrowColor(()=> '#c5b88f')
      .onNodeClick((node,event)=>{if(isGraphClick(event))callbacks.onNode(node);})
      .onNodeRightClick((node,event)=>{if(isGraphClick(event))callbacks.onPin(node);})
      .onNodeHover(node=>{if(!this.pointerOverGraph||this.fly)return;this.hovered=node?.id||null;this.highlight();callbacks.onHover(node);element.style.cursor=node?'pointer':'grab';})
      .onLinkHover(link=>{if(this.pointerOverGraph&&!this.fly)callbacks.onLinkHover(link);})
      .onBackgroundClick(event=>{if(isGraphClick(event))callbacks.onBackground();})
      .warmupTicks(40).cooldownTicks(180).d3AlphaDecay(.025).d3VelocityDecay(.58);
    element.addEventListener('pointerenter',()=>{this.pointerOverGraph=true;this.graph.enablePointerInteraction(true);});
    element.addEventListener('pointerleave',()=>{
      this.pointerOverGraph=false;
      this.graph.enablePointerInteraction(false);
      this.hovered=null;
      this.highlight();
      callbacks.onHover(null);
    });
    const renderer=this.graph.renderer(); renderer.outputColorSpace=THREE.SRGBColorSpace;
    const composer=this.graph.postProcessingComposer();
    this.bloom=new UnrealBloomPass(new THREE.Vector2(element.clientWidth,element.clientHeight),.38,.5,.3);
    composer.addPass(this.bloom);
    element.dataset.bloom=String(this.bloom.enabled);
    const controls=this.graph.controls() as Orbit; controls.enableDamping=true;controls.dampingFactor=.08;controls.autoRotateSpeed=.18;controls.minDistance=35;controls.maxDistance=3000;
    controls.addEventListener('start',()=>{this.fly=null;});
    this.graph.d3Force('charge')?.strength(-22);
    this.graph.d3Force('link')?.distance((l: AtlasLink)=>l.type==='theory-link'?100:45).strength(.025);
    this.graph.d3Force('center',null);
    this.graph.d3Force('layout',(alpha:number)=>{
      for(const node of this.visibleNodes){
        const p=this.positionFor(node);const strength=this.mode==='timeline'?.18:.06;
        node.vx=(node.vx||0)+(p.x-(node.x||0))*alpha*strength;
        node.vy=(node.vy||0)+(p.y-(node.y||0))*alpha*strength;
        node.vz=(node.vz||0)+(p.z-(node.z||0))*alpha*strength;
      }
    });
    this.focusRing.visible=false;
    this.graph.scene().add(this.focusRing);
    this.addEnvironment();
    this.labelLayer=document.createElement('div');this.labelLayer.className='cluster-labels';this.labelLayer.setAttribute('aria-hidden','true');element.append(this.labelLayer);
    for (const branch of branches) { const label=document.createElement('div');label.className='cluster-label';label.style.setProperty('--cluster-color',branch.color);label.innerHTML=`<span>${branch.nameEn}</span><small>${branch.name}</small>`;this.labelLayer.append(label);this.clusterLabels.set(branch.id as BranchId,label); }
    this.resizeObserver=new ResizeObserver(()=>{
      const {clientWidth:width,clientHeight:height}=element;
      if(!width||!height)return;
      const resized=this.graph.width()!==width||this.graph.height()!==height;
      const ratio=Math.min(devicePixelRatio,width<700?1.3:1.7,Math.sqrt(3400000/(width*height)));
      renderer.setPixelRatio(ratio);
      composer.setPixelRatio(ratio);
      this.graph.width(width).height(height);
      if(resized){
        const target=this.fly?.anchor?.node.id??this.selected;
        if(target)this.frameNode(target);
      }
    });
    this.resizeObserver.observe(element);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)this.graph.pauseAnimation();else this.graph.resumeAnimation();});
    renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();this.element.dispatchEvent(new CustomEvent('observatory-lost',{bubbles:true}));});
    this.tick();
  }

  private positionFor(node:AtlasNode):Vec {
    const index=branches.findIndex(b=>b.id===node.branch),r=random(hash(node.id));
    if(this.mode==='timeline')return{x:((node.born??node.year??1900)-1880)*3.2,y:((3.5-index)*55)+(r()-.5)*35,z:(r()-.5)*90};
    if(this.mode==='genealogy')return{x:(index-3.5)*90+(r()-.5)*100,y:(1900-(node.born??1900))*2.2,z:(r()-.5)*210};
    const center=C[index];const a=r()*Math.PI*2,z=r()*2-1,rad=30+Math.pow(r(),.55)*95;
    return{x:center[0]+Math.cos(a)*Math.sqrt(1-z*z)*rad,y:center[1]+Math.sin(a)*Math.sqrt(1-z*z)*rad*.8,z:center[2]+z*rad*.9};
  }

  setData(nodes:AtlasNode[],links:Relation[],mode:ViewMode) {
    const modeChanged=this.mode!==mode;this.mode=mode;
    this.visibleNodes=nodes.map(n=>this.nodeMap.get(n.id)!);
    this.visibleLinks=links.map(l=>({...l}));
    this.adjacency=new Map(this.visibleNodes.map(n=>[n.id,new Set<string>()]));
    for(const l of this.visibleLinks){this.adjacency.get(endpointId(l.source))?.add(endpointId(l.target));this.adjacency.get(endpointId(l.target))?.add(endpointId(l.source));}
    for(const node of this.visibleNodes){const position=this.positionFor(node);if(node.x===undefined||modeChanged){Object.assign(node,position,{vx:0,vy:0,vz:0});}}
    this.graph.graphData({nodes:this.visibleNodes,links:this.visibleLinks});
    this.graph.d3ReheatSimulation();this.timelineGroup.visible=mode==='timeline';
    for(const label of this.clusterLabels.values())label.hidden=mode!=='concept';
    if(this.fly?.anchor&&!this.adjacency.has(this.fly.anchor.node.id))this.fly=null;
    this.hovered=null;this.highlight(true);
  }

  private createNode(node:AtlasNode):THREE.Object3D {
    if(this.visuals.has(node.id))return this.visuals.get(node.id)!.group;
    const color=branchById.get(node.branch)?.color||'#d8bd85';
    const importance=Math.log2(1+(this.metrics.degree.get(node.id)||0))*.6+Math.log2(1+(this.metrics.descendants.get(node.id)||0))*.22;
    const radius=node.kind==='person'?1.65+importance*.65:2.5+importance*.35;
    const group=new THREE.Group();
    const material=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.96,toneMapped:false});
    const body=new THREE.Mesh(node.kind==='person'?this.sphereGeometry:this.theoryGeometry,material);body.scale.setScalar(radius);group.add(body);
    if(node.kind==='theory')body.rotation.set(.3,.45,.2);
    const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:this.haloTexture,color,transparent:true,opacity:.62,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));halo.scale.setScalar(radius*9);group.add(halo);
    // Pick around the visible star instead of the much wider transparent halo.
    body.raycast=()=>{};
    halo.raycast=()=>{};
    group.raycast=(raycaster,intersections)=>{
      const camera=raycaster.camera;
      const center=this.hitSphere.center.setFromMatrixPosition(group.matrixWorld);
      const depth=-this.hitDepth.copy(center).applyMatrix4(camera.matrixWorldInverse).z;
      if(depth<=0)return;
      const pixelsPerUnit=this.graph.height()*camera.projectionMatrix.elements[5]/(2*depth);
      this.hitSphere.radius=Math.max(radius*1.35,5.5/pixelsPerUnit);
      const point=raycaster.ray.intersectSphere(this.hitSphere,this.hitPoint);
      if(!point)return;
      const distance=point.distanceTo(raycaster.ray.origin);
      if(distance>=raycaster.near&&distance<=raycaster.far)intersections.push({distance,point:point.clone(),object:group});
    };
    const visual:Visual={group,body,halo,radius};this.visuals.set(node.id,visual);this.needsHighlight=true;
    return group;
  }

  private addLabel(node:AtlasNode,visual:Visual) {
    if(visual.label)return;
    const text=node.kind==='person'?(node.nameEn.length>27?node.nameEn.split(' ').slice(-2).join(' '):node.nameEn):node.name;
    visual.label=document.createElement('span');
    visual.label.className='star-label';
    visual.label.textContent=text;
    this.labelLayer.append(visual.label);
  }

  private edgeFocused(link:AtlasLink):boolean {
    const active=this.active;
    return !!active && (endpointId(link.source)===active||endpointId(link.target)===active);
  }

  private linkColor(link:AtlasLink):string {
    const source=this.nodeMap.get(endpointId(link.source));const color=source?branchById.get(source.branch)!.color:'#8194aa';
    if(this.active)return rgba(color,this.edgeFocused(link)?.92:.028);
    if(this.mode==='concept'&&source?.branch!==this.nodeMap.get(endpointId(link.target))?.branch)return rgba(color,.09);
    return rgba(color,link.type==='theory-link'?.26:link.type==='influence'?.16:link.type==='collaborator'?.22:this.mode==='genealogy'?.38:.23);
  }

  private particles(link:AtlasLink):number {
    if(this.reducedMotion)return 0;
    if(this.mode==='genealogy'&&link.type==='advisor')return this.active?(this.edgeFocused(link)?3:0):1;
    if(this.edgeFocused(link)&&link.type==='contribution')return 2;
    return 0;
  }

  private highlight(dataChanged=false) {
    const active=primaryHighlight(this.adjacency,this.pinned,this.hovered,this.selected);
    const updateLinks=dataChanged||active!==this.active;
    this.active=active;
    if(active)this.element.dataset.highlightId=active;
    else delete this.element.dataset.highlightId;
    const related=active?this.adjacency.get(active):null;
    const pinnedActive=!!this.pinned&&active===this.pinned;
    const isProbe=(id:string)=>pinnedActive&&id!==active&&(id===this.hovered||id===this.selected);
    for(const {visual} of this.nodeLabels)if(visual.label)visual.label.hidden=true;
    this.nodeLabels=[];
    for(const [id,visual] of this.visuals){
      const isActive=id===active,near=related?.has(id),dim=!!active&&!isActive&&!near;
      (visual.body.material as THREE.MeshBasicMaterial).opacity=dim?(isProbe(id)?.5:.14):1;
      visual.halo.material.opacity=dim?(isProbe(id)?.28:.055):isActive?.95:near?.8:.55;
      visual.body.scale.setScalar(visual.radius*(isActive?1.25:1));
    }
    const focused=active?this.visuals.get(active):undefined;
    this.focusRing.visible=!!focused;
    if(focused){
      this.focusRing.material.color.copy((focused.body.material as THREE.MeshBasicMaterial).color);
      this.focusRing.scale.setScalar(focused.radius);
    }
    if(this.labels){
      const candidates=this.visibleNodes.filter(node=>active?node.id===active||related?.has(node.id)||isProbe(node.id):featured.has(node.id));
      const priority=(id:string)=>id===active?3:related?.has(id)?2:id===this.selected?1:0;
      candidates.sort((a,b)=>priority(b.id)-priority(a.id)||(this.metrics.degree.get(b.id)||0)-(this.metrics.degree.get(a.id)||0));
      for(const node of candidates){
        const visual=this.visuals.get(node.id);
        if(!visual)continue;
        this.addLabel(node,visual);
        visual.label!.classList.toggle('star-label-active',node.id===active);
        this.nodeLabels.push({node,visual});
      }
    }
    if(updateLinks)this.graph.linkColor(l=>this.linkColor(l)).linkWidth(l=>this.edgeFocused(l)?.85:0).linkDirectionalParticles(l=>this.particles(l));
  }

  private positionNodeLabels(width:number,height:number){
    const camera=this.graph.camera();
    const active=this.active;
    const compact=width<=600;
    const boxes:LabelBox[]=[];
    for(const {node,visual} of this.nodeLabels){
      const label=visual.label!;
      const point=this.labelPoint.set(node.x||0,node.y||0,node.z||0).project(camera);
      const x=(point.x+1)*width/2;
      const y=(1-point.y)*height/2+visual.radius+6;
      const halfWidth=label.textContent!.length*(node.kind==='person'?3.6:6.5)+6;
      const box={left:x-halfWidth,right:x+halfWidth,top:y,bottom:y+16};
      const collides=boxes.some(other=>box.left<other.right&&box.right>other.left&&box.top<other.bottom&&box.bottom>other.top);
      label.hidden=point.z<-1||point.z>1||box.top<(node.id===active||node.id===this.selected?150:compact?218:130)||box.bottom>height-120
        ||box.left<(width>900?280:10)||box.right>width-16||collides||boxes.length>=(compact?7:17);
      if(label.hidden)continue;
      label.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px) translateX(-50%)`;
      boxes.push(box);
    }
  }

  focus(id:string) {
    this.selected=id;this.hovered=null;this.highlight();this.setRotation(false);
    this.frameNode(id);
  }

  frameNode(id:string){
    if(this.adjacency.has(id))this.focusCamera(this.nodeMap.get(id)!);
  }

  setPinned(id:string|null){this.pinned=id;this.highlight();}

  private focusCamera(node:AtlasNode){
    const camera=this.graph.camera() as THREE.PerspectiveCamera;
    const distance=340;
    const {clientWidth:width,clientHeight:height}=this.element;
    if(!height||!width)return;
    const {x:desiredX,y:desiredY}=focusPoint(this.element);
    const unitsPerPixel=2*distance*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))/height;
    const origin={x:node.x||0,y:node.y||0,z:node.z||0};
    const target=new THREE.Vector3(origin.x,origin.y,origin.z);
    target.add(new THREE.Vector3(width/2-desiredX,desiredY-height/2,0).multiplyScalar(unitsPerPixel).applyQuaternion(camera.quaternion));
    const to=new THREE.Vector3(0,0,distance).applyQuaternion(camera.quaternion).add(target);
    this.flyTo(to,target,1150,{node,origin});
  }

  clearSelection(){this.selected=null;this.hovered=null;this.highlight();}
  setLabels(on:boolean){this.labels=on;this.highlight();this.labelLayer.classList.toggle('labels-off',!on);}
  setRotation(on:boolean){this.rotating=on;const controls=this.graph.controls() as Orbit;controls.autoRotate=on&&!this.reducedMotion;}
  zoom(factor:number){const pos=this.graph.cameraPosition(),t=(this.graph.controls() as Orbit).target;const delta=new THREE.Vector3(pos.x-t.x,pos.y-t.y,pos.z-t.z).multiplyScalar(factor);delta.clampLength(40,2500);this.flyTo({x:t.x+delta.x,y:t.y+delta.y,z:t.z+delta.z},{x:t.x,y:t.y,z:t.z},450);}
  resetCamera(animated=true){this.setRotation(false);const timeline=this.mode==='timeline';this.flyTo({x:timeline?-80:30,y:timeline?30:110,z:(timeline?1180:980)*Math.max(1,750/this.element.clientWidth)},{x:innerWidth>900?-65:0,y:10,z:0},animated?1000:0);}
  getVisibleIds(){return this.visibleNodes.map(n=>n.id);}
  project(id:string){const n=this.nodeMap.get(id);return n?this.graph.graph2ScreenCoords(n.x||0,n.y||0,n.z||0):null;}

  private flyTo(to:Vec,target:Vec,duration:number,anchor?:CameraFlight['anchor']){const t=(this.graph.controls() as Orbit).target;this.fly={start:performance.now(),duration:this.reducedMotion?0:duration,from:{...this.graph.cameraPosition()},to,fromTarget:{x:t.x,y:t.y,z:t.z},target,anchor};}

  private addEnvironment() {
    const rnd=random(37),points=new Float32Array(2200*3);
    for(let i=0;i<2200;i++){const angle=rnd()*Math.PI*2,z=rnd()*2-1,r=700+rnd()*1500;points[i*3]=Math.cos(angle)*Math.sqrt(1-z*z)*r;points[i*3+1]=Math.sin(angle)*Math.sqrt(1-z*z)*r;points[i*3+2]=z*r;}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(points,3));
    this.graph.scene().add(new THREE.Points(g,new THREE.PointsMaterial({size:1,opacity:.32,transparent:true,color:'#abbace',sizeAttenuation:false,depthWrite:false})));
    const orbit=new THREE.Group();
    for(let i=0;i<3;i++){const pts:THREE.Vector3[]=[];for(let j=0;j<=240;j++){const a=j/240*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a)*(470+i*25),0,Math.sin(a)*(470+i*25)));}const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:'#688097',transparent:true,opacity:.035}));line.rotation.x=(i-1)*.17;orbit.add(line);}
    orbit.position.y=-215;this.graph.scene().add(orbit);
    for(let year=1700;year<=2050;year+=50){const x=(year-1880)*3.2;const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x,-245,-65),new THREE.Vector3(x,245,-65)]),new THREE.LineBasicMaterial({color:'#66798b',transparent:true,opacity:.18}));this.timelineGroup.add(line);const label=makeText(String(year),'#a59a80');label.position.set(x,-267,-65);label.scale.multiplyScalar(1.6);this.timelineGroup.add(label);}
    this.timelineGroup.visible=false;this.graph.scene().add(this.timelineGroup);
  }

  private tick=()=>{
    this.animation=requestAnimationFrame(this.tick);
    if(document.hidden)return;
    if(this.needsHighlight){this.needsHighlight=false;this.highlight();}
    if(this.fly){
      const flight=this.fly;
      const elapsed=flight.duration?(performance.now()-flight.start)/flight.duration:1;
      const progress=ease(Math.min(1,elapsed));
      const position=mix(flight.from,flight.to,progress);
      const target=mix(flight.fromTarget,flight.target,progress);
      if(flight.anchor){
        const {node,origin}=flight.anchor;
        const dx=((node.x??origin.x)-origin.x)*progress;
        const dy=((node.y??origin.y)-origin.y)*progress;
        const dz=((node.z??origin.z)-origin.z)*progress;
        position.x+=dx;position.y+=dy;position.z+=dz;
        target.x+=dx;target.y+=dy;target.z+=dz;
      }
      this.graph.cameraPosition(position,target,0);
      if(elapsed>=1)this.fly=null;
    }
    const active=this.active;
    const focused=active?this.nodeMap.get(active):undefined;
    if(focused){
      this.focusRing.position.set(focused.x||0,focused.y||0,focused.z||0);
      this.focusRing.quaternion.copy(this.graph.camera().quaternion);
    }
    const width=this.graph.width(),height=this.graph.height();
    if(this.labels)this.positionNodeLabels(width,height);
    if(this.mode==='concept'&&this.labels){for(const [id,label] of this.clusterLabels){const i=branches.findIndex(b=>b.id===id);const [x,y,z]=C[i];const point=this.graph.graph2ScreenCoords(x,y+124,z);const depth=this.labelPoint.set(x,y+124,z).project(this.graph.camera()).z;const visible=this.visibleNodes.some(n=>n.branch===id)&&depth>=-1&&depth<=1&&point.x>285&&point.x<width-90&&point.y>130&&point.y<height-175;label.style.display=visible?'block':'none';label.style.transform=`translate(${point.x}px,${point.y}px) translate(-50%,-50%)`;label.style.opacity=active?'.3':'.7';}}
  };

  destroy(){cancelAnimationFrame(this.animation);this.resizeObserver.disconnect();this.graph._destructor();this.labelLayer.remove();this.bloom.dispose();this.haloTexture.dispose();this.sphereGeometry.dispose();this.theoryGeometry.dispose();this.focusRing.geometry.dispose();this.focusRing.material.dispose();for(const v of this.visuals.values()){(v.body.material as THREE.Material).dispose();v.halo.material.dispose();}}
}
