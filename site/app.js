'use strict';
const $=id=>document.getElementById(id), S=NoraStory, TITLE='Suicide Hotline // いのちの電話';
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
const KEY_STORAGE='nora.ai.openrouter.v1';
function savedKey(){try{return localStorage.getItem(KEY_STORAGE)||''}catch{return ''}}
function saveKey(value){try{if(value)localStorage.setItem(KEY_STORAGE,value);else localStorage.removeItem(KEY_STORAGE);return true}catch{return false}}
let data=S.migrate(read(S.KEY),read(S.LEGACY)),channel='hotline',screen='home',key=savedKey(),busy=false,settingsReturn='home',drafts={hotline:'',personal:''};
const assets={hotline:'assets/hotline-reference.webp',personal:'assets/nora-reference.webp'};
const label=c=>c==='hotline'?TITLE:'Nora';
function notice(s=''){$('notice').textContent=s;$('notice').hidden=!s}
function persist(){try{localStorage.setItem(S.KEY,JSON.stringify(data));return true}catch{notice('Storage could not be saved. Export a backup from settings before leaving this page.');return false}}
function scrollEnd(){requestAnimationFrame(()=>{$('chat').scrollTop=$('chat').scrollHeight})}
function show(name){screen=name;for(const s of ['home','contact','conversation'])$(s).hidden=s!==name;if(name==='home')renderContacts();if(name==='conversation')render()}
function avatar(c,el){el.src=assets[c];el.alt=c==='hotline'?'Hotline contact':'Nora'}
function renderContacts(){const t=$('contacts');t.replaceChildren();for(const c of ['hotline',...(data.unlocked?['personal']:[])]){
 const b=document.createElement('button');b.className='contact-row';const img=document.createElement('img');img.className='avatar';avatar(c,img);const d=document.createElement('div');d.className='row-text';const name=document.createElement('strong');name.textContent=label(c);const last=document.createElement('small');last.textContent=data[c].at(-1)?.text|| (c==='hotline'?'Start a conversation':'Personal contact');d.append(name,last);const arrow=document.createElement('span');arrow.className='arrow';arrow.textContent='›';b.append(img,d,arrow);b.onclick=()=>openCard(c);t.append(b)}}
function openCard(c){if(c==='personal'&&!data.unlocked)return;channel=c;avatar(c,$('card-avatar'));$('card-name').textContent=label(c);$('card-subtitle').textContent=c==='hotline'?'':'Personal contact';$('card-note').textContent='';show('contact')}
function openChat(){if(channel==='hotline'&&!data.started){data.started=true;data.hotline.push({role:'assistant',text:'Hi, I’m Nora. I’m glad you reached out. Take your time, okay?',at:Date.now()});persist()}avatar(channel,$('header-avatar'));$('header-name').textContent=label(channel);$('message').value=drafts[channel];show('conversation');notice();updateComposer();checkIn()}
function dateLabel(at){const d=new Date(at);return d.toDateString()===new Date().toDateString()?'Today':d.toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'})}
function render(){const t=$('thread');t.replaceChildren();let day='';for(const m of data[channel]){
 const d=new Date(m.at).toDateString();if(day!==d){const e=document.createElement('div');e.className='day';e.textContent=dateLabel(m.at);t.append(e);day=d}
 const row=document.createElement('div');row.className='message-row '+m.role;const b=document.createElement('div');b.className='bubble '+m.role;b.textContent=m.text;const tm=document.createElement('time');tm.className='time';tm.dateTime=new Date(m.at).toISOString();tm.textContent=new Date(m.at).toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})+(m.role==='user'?(m.read?' · Read':' · Sent'):'');row.append(b,tm);t.append(row)}
 $('offer').hidden=channel!=='hotline'||!data.offer||data.unlocked;$('typing').hidden=!(busy&&activeChannel===channel);scrollEnd()}
function wallpaper(){const w=data.wall;document.documentElement.style.setProperty('--wall-image',typeof w==='string'&&/^data:image\/(png|jpeg|webp|gif);base64,/i.test(w)?'linear-gradient(#0003,#0003),url("'+w+'")':'none')}
function updateComposer(){$('send').disabled=busy||!$('message').value.trim();$('message').style.height='auto';$('message').style.height=Math.min(115,$('message').scrollHeight)+'px'}
function showSettings(){settingsReturn=screen;$('connection-status').textContent=key?'API key ready. Verified when a reply succeeds.':'AI not connected. The opening is available; connect to continue live conversation.';$('journal').value=data.journal.join('\n\n');$('milestones').value=data.milestones.join('\n\n');$('archive-status').textContent=data.archive.length?data.archive.length+' previous conversation archive(s) preserved.':'No previous archived conversation.';$('view-archive').hidden=!data.archive.length;$('archive-view').hidden=true;notificationStatus();$('sheet').showModal()}
$('home-settings').onclick=showSettings;$('card-settings').onclick=showSettings;$('close').onclick=()=>$('sheet').close();$('contact-back').onclick=()=>show('home');$('chat-back').onclick=()=>{drafts[channel]=$('message').value;show('home')};$('profile').onclick=()=>{drafts[channel]=$('message').value;openCard(channel)};$('open-chat').onclick=openChat;
$('connect').onclick=()=>{const value=$('key').value.trim();if(!value){$('connection-status').textContent='Enter a key, or leave the existing connection unchanged.';return}key=value;$('key').value='';if(!saveKey(key)){$('connection-status').textContent='Key connected for this session only: browser storage is unavailable.';return}$('connection-status').textContent='Key saved on this device; verified on first AI reply.';$('sheet').close();notice();checkIn()};
$('disconnect').onclick=()=>{if(busy){$('connection-status').textContent='Wait until the current AI reply finishes.';return}key='';$('key').value='';$('connection-status').textContent=saveKey('')?'AI key removed from this device.':'Could not clear browser storage. Remove website data to forget the saved key.'};
$('wallpaper').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(!['image/png','image/jpeg','image/webp','image/gif'].includes(f.type)||f.size>1500000){alert('Choose a PNG, JPEG, WebP or GIF photo under 1.5 MB.');return}const r=new FileReader();r.onload=()=>{const prev=data.wall;data.wall=r.result;if(!persist()){data.wall=prev;alert('Not enough browser storage.')}wallpaper()};r.readAsDataURL(f)};
$('reset-wall').onclick=()=>{data.wall='';persist();wallpaper()};
$('view-archive').onclick=()=>{const v=$('archive-view');v.hidden=!v.hidden;if(!v.hidden)v.textContent=data.archive.map(a=>a.messages.map(m=>(m.role==='user'?'You':'Nora')+': '+m.text).join('\n\n')+(a.memory?'\n\nMemory:\n'+a.memory:'')+(a.journal?'\n\nJournal:\n'+a.journal:'')).join('\n\n———\n\n')};
$('export').onclick=()=>{const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='suicide-hotline-story-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)};
$('import-chat').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f||busy)return;try{if(f.size>5000000)throw Error('Archive is too large');const incoming=JSON.parse(await f.text());if(incoming.version===2){if(data.hotline.length||data.personal.length)throw Error('A full story backup can only be restored before starting a new story. Current data remains intact.');if(!Array.isArray(incoming.hotline)||!incoming.hotline.every(S.validMessage)||!Array.isArray(incoming.personal)||!incoming.personal.every(S.validMessage))throw Error('Invalid story backup');const prev=data,restored=S.migrate(incoming,null);restored.archive=[...prev.archive,...restored.archive];data=restored;if(!persist()){data=prev;throw Error('Storage is full')}wallpaper();show('home')}else{if(!Array.isArray(incoming.messages)||!incoming.messages.every(S.validMessage))throw Error('Invalid previous Nora archive');const a={messages:S.list(incoming.messages),memory:typeof incoming.memory==='string'?incoming.memory:'',journal:typeof incoming.journal==='string'?incoming.journal:'',importedAt:Date.now()};data.archive.push(a);if(!persist()){data.archive.pop();throw Error('Storage is full')}}$('sheet').close();alert('Conversation archive preserved.')}catch(err){alert(err.message)}};
$('accept-contact').onclick=()=>{if(!data.offer||data.unlocked||busy)return;data.unlocked=true;data.offer=false;data.lastCheck=Date.now();data.milestones.push(new Date().toLocaleDateString()+' — Exchanged personal contact details.');persist();openCard('personal')};
let activeChannel=null;
function sleep(ms){return new Promise(r=>setTimeout(r,ms))}
async function request(ch,mode,text){
 const history=[...data.hotline.map(m=>({...m,ch:'hotline'})),...data.personal.map(m=>({...m,ch:'personal'}))].sort((a,b)=>a.at-b.at).slice(-50).map(m=>({role:m.role,content:(m.ch!==ch?'['+m.ch+' conversation] ':'')+m.text}));
 const instruction=mode==='checkin'?'Write a new independent personal message, or return an empty messages array if no natural reason to text. No crisis or romance escalation.':null;
 const messages=[{role:'system',content:S.context(data,ch,mode)},...history,...(instruction?[{role:'user',content:instruction}]:[])];
 if(mode==='reply'&&history.at(-1)?.content!==text)messages.push({role:'user',content:text});
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),45000);let r;try{r=await fetch('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({model:'openrouter/free',messages,max_tokens:800,temperature:.8}),signal:controller.signal})}finally{clearTimeout(timer)}
 if(!r.ok)throw Error(r.status===401?'AI key rejected. Check settings.':r.status===429?'Free model rate limit reached. Try again later.':'AI provider error ('+r.status+'). Try again.');
 const j=await r.json();return S.parseReply(j.choices?.[0]?.message?.content)
}
async function send(){
 const text=$('message').value.trim(),ch=channel;if(!text||busy)return;if(!key){notice('Connect your free-model provider key in settings to continue.');showSettings();return}
 busy=true;activeChannel=ch;drafts[ch]='';$('message').value='';notice();const m={role:'user',text,at:Date.now(),read:false};data[ch].push(m);persist();render();updateComposer();
 try{const r=await request(ch,'reply',text);if(!r.messages.length)throw Error('No reply returned. Try again.');m.read=true;persist();if(screen==='conversation'&&channel===ch)render();for(const t of r.messages){await sleep(Math.min(2600,450+t.length*14));data[ch].push({role:'assistant',text:t,at:Date.now()});persist();if(screen==='conversation'&&channel===ch)render()}S.record(data,r,ch,'reply');data.lastCheck=Date.now();persist();if(document.hidden||screen!=='conversation'||channel!==ch)notifySender(ch)}
 catch(e){const ix=data[ch].indexOf(m);if(ix>=0&&!m.read)data[ch].splice(ix,1);drafts[ch]=text;if(channel===ch)$('message').value=text;persist();notice(e.name==='AbortError'?'AI reply timed out. Retry your message.':e.message)}
 finally{busy=false;activeChannel=null;if(screen==='conversation')render();else if(screen==='home')renderContacts();updateComposer()}
}
$('composer').onsubmit=e=>{e.preventDefault();send()};$('message').oninput=()=>{drafts[channel]=$('message').value;updateComposer()};
async function checkIn(){
 if(!key||busy||document.hidden||!S.eligible(data)||$('sheet').open)return;
 data.checkAttempt=Date.now();persist();busy=true;activeChannel='personal';updateComposer();if(screen==='conversation')render();
 try{const r=await request('personal','checkin');if(r.messages.length){for(const t of r.messages)data.personal.push({role:'assistant',text:t,at:Date.now()});S.record(data,r,'personal','checkin');data.lastCheck=Date.now();persist();notifySender('personal')}}catch{/* Free model may be unavailable. No scripted fallback or repeated immediate retries. */}finally{busy=false;activeChannel=null;updateComposer();if(screen==='conversation')render();if(screen==='home')renderContacts()}
}
let sw=null;
function notificationStatus(){const n=$('notification-status');n.textContent=!('Notification'in window)?'Notifications unavailable in this browser. On iPhone, add the app to Home Screen first.':Notification.permission==='granted'?'Sender-only notifications enabled while the app can generate messages.':Notification.permission==='denied'?'Notifications blocked in device/browser settings.':'Notifications not enabled.'}
$('notifications').onclick=async()=>{if(!('Notification'in window)){notificationStatus();return}try{await Notification.requestPermission();notificationStatus()}catch{notificationStatus()}};
async function notifySender(ch){if(!('Notification'in window)||Notification.permission!=='granted')return;try{if(sw)await sw.showNotification(label(ch),{body:'',icon:assets[ch],tag:'nora-'+ch});else new Notification(label(ch),{body:''})}catch{/* Unsupported device: no false delivery claim. */}}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').then(reg=>{sw=reg}).catch(()=>{});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkIn()});setInterval(checkIn,60000);
wallpaper();persist();show('home');updateComposer();
