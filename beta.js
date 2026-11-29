import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/+esm';
const SITE='https://hvcards-beta.vuhoanghahv.workers.dev/';
const client=createClient('https://qmedkkvcpjplmlahfehe.supabase.co','sb_publishable_0pnylSrgBYbuan8SezxT_g_SlYKBKHE',{auth:{flowType:'pkce',detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});
const el=id=>document.getElementById(id), dialog=el('hvDialog'), body=el('hvBody');
const L=(en,vi)=>document.documentElement.lang==='en'?en:vi;
const mk=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const money=n=>new Intl.NumberFormat('vi-VN',{style:'currency',currency:'VND'}).format(n);
let user=null, admin=false, online=false, view='account', selected=null, epoch=0, authEpoch=0, dbEpoch=0;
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
 online=data.length>0;
 if(online){refreshGallery(data.map(r=>({...r.data,id:r.id,price:r.status==='reserved'?'RESERVED':r.status==='sold'?'SOLD':r.status==='nfs'?'NFS':r.status==='sale'?r.price:r.data.price,cur:r.currency,_hvStatus:r.status})));}
 else {if(fallback.length)refreshGallery(fallback);}
 }catch(e){if(seq!==dbEpoch)return;online=false;console.warn('Beta inventory unavailable',e.message);if(fallback.length)refreshGallery(fallback);}
}
function reset(title){body.replaceChildren();el('hvDialogTitle').textContent=title;return ++epoch;}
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
async function logout(b,status){b.disabled=true;try{const {error}=await client.auth.signOut();if(error)throw error;user=null;admin=false;header();selected=null;loginPanel();}catch(e){status.textContent=errorText(e);b.disabled=false;}}
async function openAccount(){view='account';selected=null;if(!user){loginPanel();return;}const seq=reset(admin?'Admin Dashboard':L('My Offers','Offer của tôi'));show();
 const state=msg();const account=mk('p','hv-muted',user.email||'');const out=button(L('Sign out','Đăng xuất'),()=>logout(out,state));const refresh=button(L('Refresh','Làm mới'),()=>openAccount());body.append(account,row(refresh,out),state);
 if(!online){body.append(help(L('Inventory has not been connected yet.','Database card chưa được kết nối.')));if(admin){const imp=button(L('Import current cards.json (once)','Import cards.json hiện tại (một lần)'),async()=>{if(!confirm(L('Import the current Beta collection into the database?','Import bộ sưu tập Beta hiện tại vào database?')))return;imp.disabled=true;try{const d=await window.hvStaticCards;const count=await rpc('hv_import_cards',{p_cards:d.map(c=>({...c,id:cardKey(c)}))});await loadInventory();note(`${count} cards imported`);openAccount();}catch(e){state.textContent=errorText(e);imp.disabled=false;}},true);body.append(imp);}return;}
 const list=mk('div');body.append(list);list.append(help(L('Loading offers…','Đang tải offer…')));
 try{const {data,error}=await client.from('hv_offers').select('id,card_id,buyer_email,amount,counter_amount,message,status,created_at').order('created_at',{ascending:false}).limit(100);if(seq!==epoch)return;if(error)throw error;list.replaceChildren();if(!data.length)list.append(help(L('No offers yet.','Chưa có offer.')));for(const o of data)list.append(offerItem(o));if(data.length===100)list.append(help(L('Showing the latest 100 offers.','Hiển thị 100 offer mới nhất.')));}catch(e){if(seq===epoch)list.replaceChildren(msg(errorText(e)));}
}
function offerItem(o){const item=mk('article','hv-item'), c=cards.find(c=>cardKey(c)===o.card_id);const statusLabels={pending:['Pending','Chờ phản hồi'],countered:['Counter offer','Đã trả giá'],accepted:['Accepted · Reserved','Đã chấp nhận · Giữ chỗ'],declined:['Declined','Từ chối'],withdrawn:['Withdrawn','Đã rút'],cancelled:['Cancelled','Đã hủy'],completed:['Completed','Hoàn tất']};
 item.append(mk('h3','',c?.name||o.card_id),help(L(...(statusLabels[o.status]||[o.status,o.status]))),mk('strong','',money(o.amount)),help(new Date(o.created_at).toLocaleString(document.documentElement.lang==='en'?'en-GB':'vi-VN')));
 if(o.counter_amount!==null)item.append(mk('p','',L('Counter: ','Trả giá: ')+money(o.counter_amount)));if(admin)item.append(help(o.buyer_email));if(o.message)item.append(mk('p','',o.message));
 const controls=row(),state=msg();let counterInput=null;
 const act=(label,action,confirmFirst=false)=>button(label,async()=>{if(confirmFirst&&!confirm(L('Confirm this action?','Xác nhận thao tác này?')))return;let value=null;if(action==='counter'){value=Number(counterInput.value);if(!Number.isSafeInteger(value)||value<=o.amount){state.textContent=L('Enter a valid counter above the offer.','Nhập giá trả cao hơn offer.');return;}}
 controls.querySelectorAll('button').forEach(b=>b.disabled=true);try{await rpc('hv_offer_action',{p_offer_id:o.id,p_action:action,p_counter:value});await loadInventory();note(L('Offer updated.','Đã cập nhật offer.'));if(dialog.open&&view==='account')openAccount();}catch(e){state.textContent=errorText(e);controls.querySelectorAll('button').forEach(b=>b.disabled=false);}});
 if(admin&&o.status==='pending'){controls.append(act(L('Accept','Chấp nhận'),'accept',true),act(L('Decline','Từ chối'),'decline'));counterInput=mk('input');counterInput.type='number';counterInput.min=String(o.amount+1);counterInput.step='1';counterInput.placeholder=L('Counter amount (VND)','Giá trả (VND)');item.append(field(L('Counter offer','Trả giá'),counterInput));controls.append(act(L('Counter','Gửi giá trả'),'counter'));}
 if(admin&&o.status==='countered')controls.append(act(L('Decline','Từ chối'),'decline'));
 if(!admin&&o.status==='pending')controls.append(act(L('Withdraw','Rút offer'),'withdraw',true));
 if(!admin&&o.status==='countered')controls.append(act(L('Accept counter','Chấp nhận giá trả'),'accept',true),act(L('Decline','Từ chối'),'decline'),act(L('Withdraw','Rút offer'),'withdraw'));
 if(admin&&o.status==='accepted')controls.append(act(L('Mark SOLD','Đánh dấu SOLD'),'complete',true),act(L('Release card','Bỏ giữ chỗ'),'release',true));
 if(o.status==='accepted')item.append(help(L('Agreed price: ','Giá đã chốt: ')+money(o.counter_amount??o.amount)),help(L('Contact the seller to arrange the transaction. No online payment.','Liên hệ người bán để thống nhất giao dịch. Không thanh toán online.')));
 if(controls.childElementCount)item.append(controls,state);return item;}
function openOffer(c){view='offer';selected=c;if(!online){note(L('Offers unavailable.','Chưa thể gửi offer.'));return;}if(!user){loginPanel();return;}if(admin){note(L('Use a separate collector account to test offers.','Dùng tài khoản collector khác để thử offer.'));return;}const current=cards.find(x=>cardKey(x)===cardKey(c));if(!current||st(current)!=='sale'||String(current.cur||'VND').toUpperCase()!=='VND'){note(L('Card is not available.','Card không còn khả dụng.'));return;}
 const seq=reset(L('Make an Offer','Gửi offer'));show();const amount=mk('input');amount.type='number';amount.min='1';amount.max=String(pn(current));amount.step='1';amount.required=true;const message=mk('textarea');message.rows=3;message.maxLength=500;const form=mk('form');const state=msg();const submit=mk('button','detail-action primary',L('Submit Offer','Gửi offer'));submit.type='submit';form.append(field(L('Your offer (VND)','Giá đề nghị (VND)'),amount),field(L('Message (optional)','Lời nhắn (không bắt buộc)'),message),help(L('Your verified email will be shared with the seller. No payment or delivery is arranged here.','Email đã xác minh sẽ được chia sẻ với người bán. Không thanh toán hoặc đặt giao hàng tại đây.')),row(submit),state);
 form.onsubmit=async e=>{e.preventDefault();const n=Number(amount.value);if(!Number.isSafeInteger(n)||n<1||n>pn(current)){state.textContent=L('Enter a valid VND amount up to asking price.','Nhập giá VND hợp lệ, không vượt giá bán.');return;}submit.disabled=true;try{await rpc('hv_submit_offer',{p_card_id:cardKey(current),p_amount:n,p_message:message.value});note(L('Offer submitted.','Đã gửi offer.'));if(seq===epoch&&dialog.open)openAccount();}catch(e){state.textContent=errorText(e);submit.disabled=false;}};
 body.append(mk('h3','',current.name),mk('strong','',money(pn(current))),form);
}
window.hvBeta={available:()=>online,openOffer,languageChanged:()=>{header();if(dialog.open){if(view==='offer'&&selected)openOffer(selected);else openAccount();}}};
el('hvClose').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{epoch++;selected=null;});el('hvAccount').onclick=openAccount;el('hvAccount').disabled=false;header();
async function syncSession(session){const seq=++authEpoch;const next=session?.user??null;if(user?.id!==next?.id)admin=false;user=next;header();if(user){try{const a=await rpc('hv_is_admin',{});if(seq!==authEpoch)return;admin=a===true;}catch(e){if(seq!==authEpoch)return;console.warn('Admin check failed',e.message);}}if(seq!==authEpoch)return;header();if(dialog.open&&view==='account')openAccount();}
client.auth.onAuthStateChange((event,session)=>{setTimeout(()=>syncSession(session),0)});
await loadInventory();
try{const {data,error}=await client.auth.getSession();if(error)throw error;await syncSession(data.session);if(user){const returnId=sessionStorage.getItem('hv-beta-return-card');sessionStorage.removeItem('hv-beta-return-card');if(returnId){const c=cards.find(c=>cardKey(c)===returnId);if(c&&online){openLb(c);openOffer(c);}}}}catch(e){note(errorText(e));}
// Refresh stock on return to tab, to reduce stale availability; RPCs remain authoritative.
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')loadInventory()});
