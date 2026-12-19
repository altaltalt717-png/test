document.body.innerHTML="\n<style>body{margin:0;background:#101116;color:white;font:16px system-ui}canvas,main{position:fixed;inset:0;width:100%;height:100%}main{display:grid;place-content:center;text-align:center;background:#101116}button{padding:14px;background:#a4f08a;border:0;border-radius:8px;font:inherit;cursor:pointer}progress{width:100%;accent-color:#a4f08a}</style>\n<canvas id=\"game\" tabindex=\"0\"></canvas><main><h1>Gilla Redux</h1><progress hidden></progress><p id=\"msg\">Internet required · F2 for settings</p><button>Play</button></main>\n";

const cdn=new URL('.',document.currentScript.src).href;const base='https://altaltalt717-png.github.io/test/',button=document.querySelector('button'),msg=document.querySelector('#msg'),bar=document.querySelector('progress'),canvas=document.querySelector('canvas');
button.onclick=async()=>{
button.disabled=true;msg.textContent='Checking for updates…';
try{
const manifest={"loader":[["8e6b8b8257cacbbf5fb80d681a946850145914a6a1e369aaaeb4de8b16612bfb",9336]],"framework":[["1381ee43a332081f2d0153c66b7cdf5cd5830ded3c85e1b585f631c3712897ba",102448]],"code":[["79a0c16dc33c604ad003d5d0ddeeb4c67876f7ebeb964ebbf20750c535caa1ed",3502681],["9e57a73e9164bf87d934c56a08b80d77e02f8f7832a7c16e6b70f5d6a72fd3df",3907372],["984767465c86d383281e170fb3a3558bc9ace5daa9c7562bfdc10b7ad482f2dc",3159500],["49b538233476583193ebd5517067e41a1a30e527c4dcc1d22bd186b684f36dc6",5727740],["76ffdeb83b292cca5dd062b4e94b9ec7d7adfc0bef7e060d138288d25da52c86",3565964]],"data":[["02d2ae5a40e9b1afc40957d1e934c8a9786dfa614fc73f682eaf35396881f3f8",14568083],["5940e7c1cc4198130fb724e405ac94b98888eedb3f2c3f39cbcbea15bfab0f06",14666670],["9e8b0b4e96c6ee2661be19d3c006a760bda78ceb619410896d4a91f1eb0fd140",14421106],["cd4250610ebb2b880883d0c94dd6331b62a35de695820e2bc17a998ffb8bca78",14484908],["21b8df547dc8ec445174bd9717a74eb98a114e352cf6566aa438ea29f3c6c659",14551850],["315cf8216cc9e8f9e86bb4d367130cbda690bcc4663aaff065f3c406a210f654",14645888],["edb1bb13dbfa9ce0268c161096b5fb4dd93fb4bbce03e039dd24cd1a9347ac20",15657022],["ea62ca8c2e95481ce460f1023c7218169af42630b1d7f2f02bb255954d1a5d74",15324631],["b6fb348b61027ccb37eb35e04e51a2a3f32a02c4f049cd6aab28b6c727e26506",15871299],["5855b0f229be9590beace8efaa88cd4d2e4e4b148c38e462b3fb070313837f2a",14058860],["4d0a5a9283044b3431f4ceaa56e7522bbb86adc928c19e0d0d0b79352c8b36b7",12132206],["61b4418f49092eba2980d4c069e22c8a63a99f77e50e14b281e03b11d4e61d34",11766792],["cd328cb739148c56c579fb370492dbc4ae161e1382b63bad7190b22d30fa24af",12113528],["ab78ab7b72a74ef229a1f90aaa673fee85d0d3eda83d6885cf1d53ba0f829ffa",12093692],["5f4a889a9cd9a2cf7309febbfd1d71f62188d19234bd416aa0bc5255accc4ea4",12344826],["9a84cd0c2bec249adaee5dcc40b1454bafba1b6c2a0ee97e6e3ca0bf8a62526d",11759571],["0de6827d6c615dcb225ad75fdeef915b1fb83e6cdd52230a57a4ab3ead0a8628",13590254],["215c60ac8f6c15d90c2500588f769c6664fb52fabcadc67fd7cda293dbf99c72",11316004],["f671530273efa30f2e38b189e395da542418d4316c2f1e0dc6480729a7051733",11282103],["a80e2475eee0ebf46eff1c13c83a2f8b26c884acb5a2496911d051cd78ec2e54",11115925],["4419f68aa084d79953113d6ecff7c3eadf2bd0e3dd83b74633b82cbbb01f42e4",11847085],["ffd7fed5a57e1ca784e7c310b82b981a440528c6cc89fb61840dca4fc109adc5",12633855],["d99c8f2a8b95001ac6fde0d5b00d59dd940a46e646c4c5e3209eb399744237f6",11559291],["4b2b87562a11b6b31ce3ab456b96f1092e13be2078ff3a924e3789c9bb29b868",13237960],["1c025a328d657e8b44541ecd423dea97de33c4ee87a978089478ca13828d160c",14643824],["fea763198b14bc15dab889591e06defac30dd43d46e53b391b65bb1650c6cf82",15505496],["1bd38263a8c6dd0f337e62822334f597305abf6c1e5d6717c1ae714dfaa30054",15325992],["041a64b24c7bdee7741fa2d19b68ca1d052f9b892e08777959309684d82f600d",14776068],["d01cb95b3259c66cc5774c451110501d49e7d58f3871134fb4b53c2146b536a0",15019241],["636a9627070a456dc6c4972da6376518189aa425e495b2e09f631acd8f2a726f",15540945],["f869f08327f96ed5fb87a9f80bcc731812ef9e8d7b97740add084dddc0557890",5200078]]},urls={},types={loader:'text/javascript',framework:'text/javascript',data:'application/octet-stream',code:'application/wasm'};
let cache;try{cache=await caches.open('gilla-parts-v1')}catch{}
bar.hidden=false;bar.max=Object.values(manifest).flat().reduce((sum,x)=>sum+x[1],0);bar.value=0;
for(const k of Object.keys(types)){
const queue=manifest[k],parts=[];let next=0;
async function worker(){while(next<queue.length){
const i=next++,[hash,size]=queue[i];if(!/^[a-f0-9]{64}$/.test(hash))throw Error('Invalid game index');
const url=(k==='data'?base:cdn)+hash+'.bin';let bytes;
for(let t=0;t<3;t++){try{
const hit=t?null:await cache?.match(url);
const r=hit||await fetch(url,{cache:t?'reload':'default',signal:AbortSignal.timeout(180000)});
if(!r.ok)throw Error('Download failed '+r.status);
bytes=await r.arrayBuffer();
if(bytes.byteLength!==size||Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('')!==hash)throw Error('Damaged download');
if(!hit&&cache)try{await cache.put(url,new Response(bytes))}catch{}
break}catch(e){if(t===2)throw e}}
parts[i]=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).blob();
bar.value+=size;msg.textContent='Preparing game · '+Math.floor(100*bar.value/bar.max)+'%';
}}
await Promise.all([worker(),worker(),worker()]);urls[k]=URL.createObjectURL(new Blob(parts,{type:types[k]}));
}
await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=urls.loader;s.onload=resolve;s.onerror=()=>reject(Error('Startup failed'));document.head.append(s)});
function resize(){const scale=Math.min(1,1920/innerWidth,1080/innerHeight);canvas.width=innerWidth*scale;canvas.height=innerHeight*scale}resize();addEventListener('resize',resize);
window.gilla=await createUnityInstance(canvas,{dataUrl:urls.data,codeUrl:urls.code,frameworkUrl:urls.framework,streamingAssetsUrl:base+'StreamingAssets',companyName:'Gilla Redux',productName:'Gilla Redux',productVersion:'1.0',matchWebGLToCanvasSize:false,devicePixelRatio:1},p=>msg.textContent='Starting · '+Math.round(100*p)+'%');
document.querySelector('main').remove();canvas.focus();Object.values(urls).forEach(u=>URL.revokeObjectURL(u));
}catch(e){msg.textContent=e.message;button.disabled=false;button.textContent='Retry';button.onclick=()=>location.reload()}
};
