import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/+esm';
const SITE='https://hvcards-beta.vuhoanghahv.workers.dev/';
const client=createClient('https://qmedkkvcpjplmlahfehe.supabase.co','sb_publishable_0pnylSrgBYbuan8SezxT_g_SlYKBKHE',{auth:{flowType:'pkce',detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});
const el=id=>document.getElementById(id), dialog=el('hvDialog'), body=el('hvBody');
const L=(en,vi)=>document.documentElement.lang==='en'?en:vi;
const mk=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const money=n=>new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND'}).format(n);
let user=null, admin=false, online=false, view='account', selected=null, epoch=0, authEpoch=0, dbEpoch=0;
let inventory=new Map(), dashboardFilter='all', dashboardSearch='', dashboardSort='recent';
const note=(text)=>{const n=el('hvNotice');n.textContent=text;n.hidden=false;clearTimeout(note.timer);note.timer=setTimeout(()=>n.hidden=true,6000)};
function header(){el('hvAccount').textContent=admin?'Admin':user?L('My Offers','Offer của tôi'):L('Account','Tài khoản');}
function refreshGallery(newCards){
 const current=el('lb').open?new URL(location.href).searchParams.get('card'):null;
 cards=newCards;loaded=true;loadError=false;pocketCache.clear();lastGridKey='';
 const oldFilters=filterIds.map(id=>el(id).value);for(const id of filterIds.slice(0,4)){const e=el(id);while(e.options.length>1)e.remove(1);}fillFilters();filterIds.forEach((id,i)=>{const e=el(id);if(id.endsWith('Price')||[...e.options].some(o=>o.value===oldFilters[i]))e.value=oldFilters[i]});
 drawTabs();renderShowcase();render();
 if(current){const found=cards.find(c=>cardKey(c)===current);if(found)openLb(found);else el('lb').close();}
}
async function loadInventory(){
 const seq=++dbEpoch;const fallback=await window.hvStaticCards;
 try{const {data,error}=await client.from('hv_cards').select('id,data,position,status,price,currency').order('position').limit(501);if(seq!==dbEpoch)return;if(error)throw error;
 inventory=new Map(data.map(r=>[r.id,r]));online=data.length>0;
 if(online){refreshGallery(data.map(r=>({...r.data,id:r.id,price:r.status==='reserved'?'RESERVED':r.status==='sold'?'SOLD':r.status==='nfs'?'NFS':r.status==='sale'?r.price:r.data.price,cur:r.currency,_hvStatus:r.status})));}
 else {if(fallback.length)refreshGallery(fallback);}
 }catch(e){if(seq!==dbEpoch)return;online=false;inventory.clear();console.warn('Beta inventory unavailable',e.message);if(fallback.length)refreshGallery(fallback);}
}
function reset(title){dialog.classList.toggle('hv-dashboard',view==='account'&&!!user);body.replaceChildren();el('hvDialogTitle').textContent=title;return ++epoch;}
function show(){if(!dialog.open)dialog.showModal();}
function msg(text=''){return mk('p','hv-msg',text)}
function button(label,handler,primary=false){const b=mk('button','detail-action'+(primary?' primary':''),label);b.type='button';b.onclick=handler;return b;}
function field(label,node){const l=mk('label','',label);l.append(node);return l;}
function help(text){return mk('p','hv-muted',text);}
function errorText(e){return e?.message||L('Something went wrong.','Có lỗi xảy ra.');}
async function rpc(name,args){const {data,error}=await client.rpc(name,args);if(error)throw error;return data;}
function row(...children){const r=mk('div','hv-row');r.append(...children);return r;}
function loginPanel(){
 const target=selected?L('Sign in to make an offer','Đăng nhập để gửi offer'):L('Welcome to HVCARDS','Chào mừng đến HVCARDS');reset(target);show();
 const status=msg();const b=button(L('Continue with Google','Tiếp tục với Google'),async()=>{
 if(location.origin!==new URL(SITE).origin){status.textContent=L('Sign-in is only enabled on the official Beta URL.','Chỉ đăng nhập tại URL Beta chính thức.');return;}
 b.disabled=true;try{if(selected)sessionStorage.setItem('hv-beta-return-card',cardKey(selected));else sessionStorage.removeItem('hv-beta-return-card');const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:SITE}});if(error)throw error;}catch(e){b.disabled=false;status.textContent=errorText(e);}
 },true);
 body.append(help(L('Your Google account email is used for sign-in and will be visible to the seller when you submit an offer. Offers are private to you and the seller. No payment is collected. Beta testing only.','Email Google dùng để đăng nhập và sẽ được chia sẻ với người bán khi bạn gửi offer. Offer chỉ hiển thị với bạn và người bán. Không thu tiền. Chỉ thử nghiệm Beta.')),b,status);
}
async function logout(b,status){b.disabled=true;try{const {error}=await client.auth.signOut();if(error)throw error;user=null;admin=false;dashboardFilter='all';dashboardSearch='';dashboardSort='recent';header();selected=null;loginPanel();}catch(e){status.textContent=errorText(e);b.disabled=false;}}
async function openAccount(){view='account';selected=null;if(!user){loginPanel();return;}const seq=reset(admin?'Admin Dashboard':L('My Offers','Offer của tôi'));show();
 const state=msg();const account=mk('p','hv-muted',user.email||'');const out=button(L('Sign out','Đăng xuất'),()=>logout(out,state));const refresh=button(L('Refresh','Làm mới'),async()=>{refresh.disabled=true;await loadInventory();if(seq===epoch&&dialog.open)openAccount();});body.append(account,row(refresh,out),state);
 if(!online){body.append(help(L('Inventory has not been connected yet.','Database card chưa được kết nối.')));if(admin){const imp=button(L('Import current cards.json (once)','Import cards.json hiện tại (một lần)'),async()=>{if(!confirm(L('Import the current Beta collection into the database?','Import bộ sưu tập Beta hiện tại vào database?')))return;imp.disabled=true;try{const d=await window.hvStaticCards;const count=await rpc('hv_import_cards',{p_cards:d.map(c=>({...c,id:cardKey(c)}))});await loadInventory();note(`${count} cards imported`);openAccount();}catch(e){state.textContent=errorText(e);imp.disabled=false;}},true);body.append(imp);}return;}
 const list=mk('div','hv-list');body.append(list);list.append(help(L('Loading offers…','Đang tải offer…')));
 try{const {data,error,count}=await client.from('hv_offers').select('id,card_id,buyer_email,amount,counter_amount,message,status,created_at,updated_at',{count:'exact'}).order('created_at',{ascending:false}).order('id',{ascending:false}).limit(100);if(seq!==epoch)return;if(error)throw error;renderDashboard(list,data,count);}catch(e){if(seq===epoch)list.replaceChildren(msg(errorText(e)));}
}
const statusLabels={pending:['Pending','Chờ phản hồi'],countered:['Counter offer','Đã trả giá'],accepted:['Accepted · Reserved','Đã chấp nhận · Giữ chỗ'],declined:['Declined','Từ chối'],withdrawn:['Withdrawn','Đã rút'],cancelled:['Cancelled','Đã hủy'],completed:['Completed','Hoàn tất']};
const statusLabel=s=>L(...(statusLabels[s]||[s,s]));
const closedStatuses=['declined','withdrawn','cancelled','completed'];
const dateLabel=value=>new Date(value).toLocaleString(document.documentElement.lang==='en'?'en-GB':'vi-VN');
const cardFor=o=>cards.find(c=>cardKey(c)===o.card_id)||inventory.get(o.card_id)?.data;
const matchesStatus=(o,f)=>f==='all'||(f==='closed'?closedStatuses.includes(o.status):o.status===f);
function renderDashboard(root,offers,total){
 root.replaceChildren();const stats=mk('div','hv-stats'), controls=mk('div','hv-tools'), result=mk('p','hv-muted hv-result'), items=mk('div','hv-items');
 const shown=offers.length;const hint=help(L(`Summary of latest ${shown} offers${total>shown?' · '+total+' total':''}.`,`Thống kê ${shown} offer mới nhất${total>shown?' · tổng '+total:''}.`));
 const groups=[['all',L('All offers','Tất cả offer')],['pending',L('Pending','Chờ phản hồi')],['countered',L('Countered','Đã trả giá')],['accepted',L('Reserved','Đang giữ chỗ')],['completed',L('Completed','Hoàn tất')],['closed',L('Closed (all)','Đã kết thúc')]];
 const tiles=[];for(const [key,label] of groups){const b=mk('button','hv-stat');b.type='button';b.append(mk('span','',label),mk('strong','',String(offers.filter(o=>matchesStatus(o,key)).length)));b.onclick=()=>{dashboardFilter=key;filter.value=key;draw();};stats.append(b);tiles.push([key,b]);}
 const search=mk('input');search.type='search';search.placeholder=admin?L('Search card or buyer email…','Tìm card hoặc email người mua…'):L('Search card…','Tìm card…');search.value=dashboardSearch;search.setAttribute('aria-label',search.placeholder);
 const filter=mk('select');filter.setAttribute('aria-label',L('Filter status','Lọc trạng thái'));for(const [key,label] of [...groups,...['declined','withdrawn','cancelled'].map(s=>[s,statusLabel(s)])]){const op=mk('option','',label);op.value=key;filter.append(op);}filter.value=dashboardFilter;
 const sort=mk('select');sort.setAttribute('aria-label',L('Sort offers','Sắp xếp offer'));for(const [key,label] of [['recent',L('Newest','Mới nhất')],['updated',L('Recently updated','Vừa cập nhật')],['oldest',L('Oldest','Cũ nhất')],['highest',L('Highest offer','Offer cao nhất')]]){const op=mk('option','',label);op.value=key;sort.append(op);}sort.value=dashboardSort;
 search.oninput=()=>{dashboardSearch=search.value;draw();};filter.onchange=()=>{dashboardFilter=filter.value;draw();};sort.onchange=()=>{dashboardSort=sort.value;draw();};
 const clear=button(L('Reset filters','Xóa bộ lọc'),()=>{dashboardFilter='all';dashboardSearch='';dashboardSort='recent';filter.value='all';search.value='';sort.value='recent';draw();});
 controls.append(search,filter,sort,clear);root.append(hint,stats,controls,result,items);
 function draw(){const q=dashboardSearch.trim().toLocaleLowerCase();let filtered=offers.filter(o=>matchesStatus(o,dashboardFilter)&&(!q||[cardFor(o)?.name,o.card_id,admin?o.buyer_email:''].some(v=>String(v??'').toLocaleLowerCase().includes(q))));
 if(dashboardSort==='highest')filtered.sort((a,b)=>Number(b.amount)-Number(a.amount));else if(dashboardSort==='oldest')filtered.sort((a,b)=>Date.parse(a.created_at)-Date.parse(b.created_at));else if(dashboardSort==='updated')filtered.sort((a,b)=>Date.parse(b.updated_at||b.created_at)-Date.parse(a.updated_at||a.created_at));
 for(const [key,b] of tiles){b.classList.toggle('active',dashboardFilter===key);b.setAttribute('aria-pressed',String(dashboardFilter===key));}
 result.textContent=L(`${filtered.length} of ${shown} loaded offers`,`${filtered.length} / ${shown} offer đã tải`);items.replaceChildren();if(!filtered.length)items.append(help(offers.length?L('No matching offers.','Không có offer phù hợp.'):L('No offers yet.','Chưa có offer.')));for(const o of filtered)items.append(offerItem(o));}
 draw();
}
function offerItem(o){const item=mk('article','hv-item hv-offer'), c=cardFor(o), meta=inventory.get(o.card_id), ask=Number(meta?.price), known=meta?.price!=null&&Number.isFinite(ask)&&ask>0;
 const head=mk('div','hv-offer-head'), info=mk('div','hv-offer-info');
 if(c?.img){const media=mk('div','hv-offer-media loading-image');media.append(imageFor(c));head.append(media);}
 const name=mk('h3','',c?.name||o.card_id), chip=mk('span','hv-status hv-status-'+o.status,statusLabel(o.status));info.append(chip,name);
 if(c?.brand||c?.season)info.append(help([c.brand,c.season].filter(Boolean).join(' · ')));
 if(known)info.append(help(L('Current asking price: ','Giá niêm yết hiện tại: ')+money(ask)));
 const amount=mk('div','hv-offer-price');amount.append(mk('span','hv-muted',L('Original offer','Offer ban đầu')),mk('strong','',money(o.amount)));if(known){const diff=(Number(o.amount)-ask)/ask*100;amount.append(mk('span','hv-diff',diff===0?L('At asking price','Bằng giá niêm yết'):L(`${Math.abs(diff).toFixed(1)}% ${diff<0?'below':'above'} asking price`,`${Math.abs(diff).toFixed(1)}% ${diff<0?'thấp hơn':'cao hơn'} giá niêm yết`)));}info.append(amount);head.append(info);item.append(head);
 if(o.counter_amount!=null)item.append(mk('p','hv-counter-value',L('Counter offer: ','Giá trả: ')+money(o.counter_amount)));
 const details=mk('div','hv-offer-meta');if(admin)details.append(help(L('Buyer: ','Người mua: ')+o.buyer_email));details.append(help(L('Created: ','Ngày gửi: ')+dateLabel(o.created_at)));if(o.updated_at&&o.updated_at!==o.created_at)details.append(help(L('Updated: ','Cập nhật: ')+dateLabel(o.updated_at)));item.append(details);
 if(o.message)item.append(mk('p','hv-offer-message',o.message));
 const controls=row(),state=msg();let counterInput=null;
 const act=(label,action,confirmFirst=false)=>{const b=button(label,async()=>{if(confirmFirst&&!confirm(L('Confirm this action?','Xác nhận thao tác này?')))return;let value=null;if(action==='counter'){value=Number(counterInput.value);if(!Number.isSafeInteger(value)||value<=o.amount||(known&&value>ask)){state.textContent=L('Counter must be above the offer and no higher than asking price.','Giá trả phải cao hơn offer và không vượt giá niêm yết.');return;}}
 controls.querySelectorAll('button').forEach(b=>b.disabled=true);try{await rpc('hv_offer_action',{p_offer_id:o.id,p_action:action,p_counter:value});await loadInventory();note(L('Offer updated.','Đã cập nhật offer.'));if(dialog.open&&view==='account')openAccount();}catch(e){state.textContent=errorText(e);controls.querySelectorAll('button').forEach(b=>b.disabled=false);}});b.classList.add('hv-action-'+action);return b;};
 if(admin&&o.status==='pending'){controls.append(act(L('Accept','Chấp nhận'),'accept',true),act(L('Decline','Từ chối'),'decline'));counterInput=mk('input');counterInput.type='number';counterInput.min=String(o.amount+1);counterInput.step='1';if(known)counterInput.max=String(ask);counterInput.placeholder=L('Counter amount (VND)','Giá trả (VND)');const preview=help('');counterInput.oninput=()=>{const n=Number(counterInput.value);preview.textContent=Number.isSafeInteger(n)&&n>0?money(n):'';};item.append(field(L('Counter offer','Trả giá'),counterInput),preview);controls.append(act(L('Counter','Gửi giá trả'),'counter'));}
 if(admin&&o.status==='countered')controls.append(act(L('Decline','Từ chối'),'decline'));
 if(!admin&&o.status==='pending')controls.append(act(L('Withdraw','Rút offer'),'withdraw',true));
 if(!admin&&o.status==='countered')controls.append(act(L('Accept counter','Chấp nhận giá trả'),'accept',true),act(L('Decline','Từ chối'),'decline'),act(L('Withdraw','Rút offer'),'withdraw'));
 if(admin&&o.status==='accepted')controls.append(act(L('Mark SOLD','Đánh dấu SOLD'),'complete',true),act(L('Release card','Bỏ giữ chỗ'),'release',true));
 if(['accepted','completed'].includes(o.status))item.append(help(L('Agreed price: ','Giá đã chốt: ')+money(o.counter_amount??o.amount)));if(o.status==='accepted')item.append(help(L('Contact the seller to arrange the transaction. No online payment.','Liên hệ người bán để thống nhất giao dịch. Không thanh toán online.')));
 if(controls.childElementCount)item.append(controls,state);return item;}
function openOffer(c){view='offer';selected=c;if(!online){note(L('Offers unavailable.','Chưa thể gửi offer.'));return;}if(!user){loginPanel();return;}if(admin){note(L('Use a separate collector account to test offers.','Dùng tài khoản collector khác để thử offer.'));return;}const current=cards.find(x=>cardKey(x)===cardKey(c));if(!current||st(current)!=='sale'||String(current.cur||'VND').toUpperCase()!=='VND'){note(L('Card is not available.','Card không còn khả dụng.'));return;}
 const seq=reset(L('Make an Offer','Gửi offer'));show();const amount=mk('input');amount.type='number';amount.min='1';amount.max=String(pn(current));amount.step='1';amount.required=true;const message=mk('textarea');message.rows=3;message.maxLength=500;const form=mk('form');const state=msg();const submit=mk('button','detail-action primary',L('Submit Offer','Gửi offer'));submit.type='submit';form.append(field(L('Your offer (VND)','Giá đề nghị (VND)'),amount),field(L('Message (optional)','Lời nhắn (không bắt buộc)'),message),help(L('Your verified email will be shared with the seller. No payment or delivery is arranged here.','Email đã xác minh sẽ được chia sẻ với người bán. Không thanh toán hoặc đặt giao hàng tại đây.')),row(submit),state);
 form.onsubmit=async e=>{e.preventDefault();const n=Number(amount.value);if(!Number.isSafeInteger(n)||n<1||n>pn(current)){state.textContent=L('Enter a valid VND amount up to asking price.','Nhập giá VND hợp lệ, không vượt giá bán.');return;}submit.disabled=true;try{await rpc('hv_submit_offer',{p_card_id:cardKey(current),p_amount:n,p_message:message.value});note(L('Offer submitted.','Đã gửi offer.'));if(seq===epoch&&dialog.open)openAccount();}catch(e){state.textContent=errorText(e);submit.disabled=false;}};
 body.append(mk('h3','',current.name),mk('strong','',money(pn(current))),form);
}
window.hvBeta={available:()=>online,openOffer,languageChanged:()=>{header();if(dialog.open){if(view==='offer'&&selected)openOffer(selected);else openAccount();}}};
el('hvClose').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{epoch++;selected=null;});el('hvAccount').onclick=openAccount;el('hvAccount').disabled=false;header();
async function syncSession(session){const seq=++authEpoch;const next=session?.user??null;if(user?.id!==next?.id){admin=false;dashboardFilter='all';dashboardSearch='';dashboardSort='recent';}user=next;header();if(user){try{const a=await rpc('hv_is_admin',{});if(seq!==authEpoch)return;admin=a===true;}catch(e){if(seq!==authEpoch)return;console.warn('Admin check failed',e.message);}}if(seq!==authEpoch)return;header();if(dialog.open&&view==='account')openAccount();}
client.auth.onAuthStateChange((event,session)=>{setTimeout(()=>syncSession(session),0)});
await loadInventory();
try{const {data,error}=await client.auth.getSession();if(error)throw error;await syncSession(data.session);if(user){const returnId=sessionStorage.getItem('hv-beta-return-card');sessionStorage.removeItem('hv-beta-return-card');if(returnId){const c=cards.find(c=>cardKey(c)===returnId);if(c&&online){openLb(c);openOffer(c);}}}}catch(e){note(errorText(e));}
// Refresh stock on return to tab, to reduce stale availability; RPCs remain authoritative.
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')loadInventory()});
