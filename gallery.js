
const $=s=>document.querySelector(s);
let cards=[];
const translations={"Make an Offer":["Make an Offer","Gửi offer"],"RESERVED":["RESERVED","ĐÃ GIỮ CHỖ"],"Reserved for a buyer":["Reserved for a buyer","Đã giữ chỗ cho người mua"],"PERSONAL SPORTS CARD COLLECTION":["PERSONAL SPORTS CARD COLLECTION","BỘ SƯU TẬP THẺ THỂ THAO CÁ NHÂN"],"Liên hệ mua bán / trao đổi card":["Contact for buying / trading cards","Liên hệ mua bán / trao đổi card"],"Collection Overview":["Collection Overview","Tổng quan bộ sưu tập"],"TOTAL CARDS":["TOTAL CARDS","TỔNG SỐ CARD"],"FOR SALE":["FOR SALE","ĐANG BÁN"],"PERSONAL COLLECTION":["PERSONAL COLLECTION","BỘ SƯU TẬP CÁ NHÂN"],"Collection Highlights":["Collection Highlights","Điểm nhấn bộ sưu tập"],"One legend. One rising star.":["One legend. One rising star.","Một huyền thoại. Một ngôi sao đang lên."],"Explore Collection ↓":["Explore Collection ↓","Khám phá bộ sưu tập ↓"],"Recently Added":["Recently Added","Mới cập nhật"],"The latest additions to my collection.":["The latest additions to my collection.","Những card mới nhất trong bộ sưu tập."],"Explore Collection":["Explore Collection","Khám phá bộ sưu tập"],"Discover the full HVCARDS collection.":["Discover the full HVCARDS collection.","Khám phá toàn bộ bộ sưu tập HVCARDS."],"Tìm cầu thủ, hãng, Auto...":["Search player, brand, autograph...","Tìm cầu thủ, hãng, Auto..."],"Tìm kiếm card":["Search cards","Tìm kiếm card"],"Xóa tìm kiếm":["Clear search","Xóa tìm kiếm"],"Còn hàng":["Available for sale","Đang bán"],"Not For Sale":["Not for sale","Không bán"],"Đã bán":["Sold","Đã bán"],"Sắp xếp":["Sort by","Sắp xếp"],"Thứ tự trong danh sách":["Default order","Thứ tự trong danh sách"],"Giá thấp đến cao":["Price: low to high","Giá thấp đến cao"],"Giá cao đến thấp":["Price: high to low","Giá cao đến thấp"],"Tên A đến Z":["Name: A to Z","Tên A đến Z"],"Advanced Filters":["Advanced Filters","Bộ lọc nâng cao"],"Manufacturer":["Manufacturer","Hãng sản xuất"],"Team / National Team":["Team / National Team","CLB / Đội tuyển"],"Card Type":["Card Type","Loại card"],"Season":["Season","Mùa thẻ"],"All brands":["All brands","Tất cả hãng"],"All teams":["All teams","Tất cả đội"],"All types":["All types","Tất cả loại"],"All seasons":["All seasons","Tất cả mùa"],"Min price (VND)":["Min price (VND)","Giá tối thiểu (VND)"],"Max price (VND)":["Max price (VND)","Giá tối đa (VND)"],"No limit":["No limit","Không giới hạn"],"Price range applies only to FOR SALE cards priced in VND.":["Price range applies only to FOR SALE cards priced in VND.","Khoảng giá chỉ áp dụng cho card đang bán bằng VND."],"View Sold Archive":["View Sold Archive","Xem kho card đã bán"],"Đang tải danh sách thẻ…":["Loading cards…","Đang tải danh sách thẻ…"],"Reset Filters":["Reset Filters","Đặt lại bộ lọc"],"Collect. Trade. Connect.":["Collect. Trade. Connect.","Sưu tầm. Trao đổi. Kết nối."],"Footer navigation":["Footer navigation","Điều hướng cuối trang"],"Home":["Home","Trang chủ"],"Collection":["Collection","Bộ sưu tập"],"Contact":["Contact","Liên hệ"],"© HVCARDS · Independent personal sports card collection. Not affiliated with any club or card manufacturer.":["© HVCARDS · Independent personal sports card collection. Not affiliated with any club or card manufacturer.","© HVCARDS · Bộ sưu tập thẻ thể thao cá nhân độc lập. Không liên kết với bất kỳ CLB hay hãng sản xuất card nào."],"Về đầu trang":["Back to top","Về đầu trang"],"↑ Back to Top":["↑ Back to Top","↑ Về đầu trang"],"Chi tiết card":["Card details","Chi tiết card"],"ALL":["ALL","TẤT CẢ"],"Football":["Football","Bóng đá"],"SOLD":["SOLD","ĐÃ BÁN"],"or Best Offer":["or Best Offer","or Best Offer · Có thể thương lượng"],"Not for sale":["Not for sale","Không bán"],"No longer available":["No longer available","Đã bán"],"Price unavailable":["Price unavailable","Chưa có giá"],"Link card chưa xác định duy nhất. Vui lòng tìm card trong bộ sưu tập.":["This card link is ambiguous. Please find the card in the collection.","Link card chưa xác định duy nhất. Vui lòng tìm card trong bộ sưu tập."],"Card này không còn trong bộ sưu tập hoặc đường dẫn không còn hợp lệ.":["This card is no longer in the collection or the link is invalid.","Card này không còn trong bộ sưu tập hoặc đường dẫn không còn hợp lệ."],"Sports card":["Sports card","Thẻ thể thao"],"Xem lớn: ":["Enlarge: ","Xem lớn: "],"thẻ":["card","thẻ"],"NEW":["NEW","MỚI"],"(chưa đặt tên)":["(Untitled card)","(chưa đặt tên)"],"Xem chi tiết ":["View details: ","Xem chi tiết "],"Collection Highlight":["Collection Highlight","Card nổi bật"],"The Legend":["The Legend","Huyền thoại"],"The Rising Star":["The Rising Star","Ngôi sao đang lên"],"The Rising Gem":["The Rising Gem","Viên ngọc đang lên"],"View card":["View card","Xem card"],"Back to Collection":["Back to Collection","Về bộ sưu tập"],"Sold Archive":["Sold Archive","Kho card đã bán"],"Min price must not exceed max price.":["Min price must not exceed max price.","Giá tối thiểu không được lớn hơn giá tối đa."],"Không đọc được file cards.json.":["Could not load cards.json.","Không đọc được file cards.json."],"Không có thẻ nào khớp với bộ lọc.":["No cards match your filters.","Không có thẻ nào khớp với bộ lọc."],"Đóng chi tiết card":["Close card details","Đóng chi tiết card"],"Front":["Front","Mặt trước"],"Back":["Back","Mặt sau"],"Actual front":["Actual front","Ảnh thật mặt trước"],"Actual back":["Actual back","Ảnh thật mặt sau"],"Mặt trước · Ảnh gallery":["Front · Gallery image","Mặt trước · Ảnh trưng bày"],"Mặt sau · Ảnh gallery":["Back · Gallery image","Mặt sau · Ảnh trưng bày"],"Mặt trước · Ảnh chụp thực tế":["Front · Actual photo","Mặt trước · Ảnh chụp thực tế"],"Mặt sau · Ảnh chụp thực tế":["Back · Actual photo","Mặt sau · Ảnh chụp thực tế"],"Không tải được ảnh.":["Image could not be loaded.","Không tải được ảnh."],"Chưa có ảnh card.":["No card image available.","Chưa có ảnh card."],"Untitled card":["Untitled card","Card chưa có tên"],"STATUS UNKNOWN":["STATUS UNKNOWN","CHƯA RÕ TRẠNG THÁI"],"Hãng":["Manufacturer","Hãng"],"Đội / CLB":["Team / Club","Đội / CLB"],"Mùa thẻ":["Season","Mùa thẻ"],"Bộ thẻ":["Set","Bộ thẻ"],"Serial":["Serial","Serial"],"Loại card":["Card type","Loại card"],"Grade":["Grade","Điểm grade"],"Thông tin":["Information","Thông tin"],"Contact to Buy / Trade":["Contact to Buy / Trade","Liên hệ mua / trao đổi"],"Contact Collector":["Contact Collector","Liên hệ collector"],"Nội dung để sao chép thủ công":["Text to copy manually","Nội dung để sao chép thủ công"],"Không sao chép tự động được. Hãy nhấn Ctrl+C hoặc dùng chức năng Copy trên điện thoại.":["Automatic copying failed. Press Ctrl+C or use Copy on your phone.","Không sao chép tự động được. Hãy nhấn Ctrl+C hoặc dùng chức năng Copy trên điện thoại."],"Copied!":["Copied!","Đã sao chép!"],"Copy card name":["Copy card name","Sao chép tên card"],"Share card":["Share card","Chia sẻ card"],"Ảnh gallery có thể được tăng nét hoặc cân bằng ánh sáng để trưng bày. ":["Gallery images may be sharpened or adjusted for display. ","Ảnh gallery có thể được tăng nét hoặc cân bằng ánh sáng để trưng bày. "],"Vui lòng xem ảnh Actual để tham khảo tình trạng thực tế.":["Refer to actual photos to assess card condition.","Vui lòng xem ảnh chụp thực tế để tham khảo tình trạng card."],"Ảnh chụp thực tế có thể được cung cấp khi liên hệ.":["Actual photos may be provided on request.","Ảnh chụp thực tế có thể được cung cấp khi liên hệ."]," Không dùng ảnh đã xử lý để xác định tình trạng card.":[" Do not use enhanced images to assess card condition."," Không dùng ảnh đã xử lý để xác định tình trạng card."],"Related Cards":["Related Cards","Card liên quan"],"Không đọc được file cards.json. Kiểm tra file có nằm cùng thư mục với index.html và viết đúng định dạng không.":["Could not load cards.json. Check that it is in the same folder as index.html and contains valid JSON.","Không đọc được file cards.json. Kiểm tra file có nằm cùng thư mục với index.html và viết đúng định dạng không."],"Image unavailable":["Image unavailable","Không có ảnh"],"Unspecified":["Unspecified","Chưa xác định"],"Autograph":["Autograph","Chữ ký (Auto)"],"On-card Auto":["On-card Auto","Chữ ký trực tiếp (On-card)"],"Relic":["Relic","Relic / Kỷ vật"],"Auto Relic":["Auto Relic","Chữ ký + Relic"],"Patch":["Patch","Patch / Mảnh áo"],"Numbered":["Numbered","Có số serial"],"Graded":["Graded","Đã chấm điểm"],"Other":["Other","Khác"],"Base":["Base","Thẻ thường"],"England":["England","Anh"],"Germany":["Germany","Đức"],"NFS":["NFS","NFS"],"Card":["Card","Card"]};
let language="vi";try{if(localStorage.getItem("hvcards-language")==="en")language="en"}catch{}
const t=key=>translations[key]?.[language==="en"?0:1]??key;
const statusLabel=state=>t(SL[state]||"STATUS UNKNOWN");
function translateStatic(){document.documentElement.lang=language;document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));for(const attr of ["placeholder","aria-label","title"]){document.querySelectorAll("[data-i18n-"+attr+"]").forEach(el=>el.setAttribute(attr,t(el.getAttribute("data-i18n-"+attr))));}document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===language)));}
function changeLanguage(next){if(next===language)return;language=next;hvTrack('language',null,next);try{localStorage.setItem("hvcards-language",language)}catch{}translateStatic();window.hvBeta?.languageChanged();pocketCache.clear();lastGridKey="";drawTabs();if(loaded){translateFilterOptions();renderShowcase();}render();}

let loadError=false, loaded=false;
const fmt=(n,c)=>{c=c||'VND';try{return new Intl.NumberFormat(c==='USD'?'en-US':'vi-VN',{style:'currency',currency:c,maximumFractionDigits:c==='USD'?2:0}).format(n)}catch(e){return n+' '+c}};

const pn=c=>{const v=c.price;return typeof v==='number'?v:(/^\d+(\.\d+)?$/.test(String(v).trim())?+v:NaN)};
const plabel=c=>isNaN(pn(c))?(String(c.price??'').trim().toUpperCase()||'—'):fmt(pn(c),c.cur);
const cmp=d=>(a,b)=>{const x=pn(a),y=pn(b);return isNaN(x)?(isNaN(y)?0:1):isNaN(y)?-1:d*(x-y)};
const ALWAYS=['Football','F1'];
const ALIAS={'bóng đá':'Football','bong da':'Football','soccer':'Football'};
const st=c=>{const t=String(c.price??'').trim().toLowerCase();return c._hvStatus==='reserved'?'reserved':/^sold/.test(t)?'sold':/^(nfs|nft|not for sale)/.test(t)?'nfs':!isNaN(pn(c))?'sale':''};
const SL={sale:'FOR SALE',nfs:'NFS',sold:'SOLD',reserved:'RESERVED'};
const sp=c=>{const x=(c.sport||'').trim();return ALIAS[x.toLowerCase()]||x};
let tab='all',status='',labels={};
const BEST_OFFER = 'or Best Offer';
const priceTitle=c=>st(c)==='sale'?plabel(c):st(c)==='nfs'?'NFS':st(c)==='sold'?t('SOLD'):st(c)==='reserved'?t('RESERVED'):plabel(c);
const priceHint=c=>t({sale:BEST_OFFER,nfs:'Not for sale',sold:'No longer available',reserved:'Reserved for a buyer'}[st(c)]||'Price unavailable');
// An explicit id is preferred. Existing cards get an ID derived from their image path.
// It is independent of price, status, and list order.
function legacyCardKey(c){
  const source=String(c.img||c.back||c.actual||[c.name,c.brand,c.season,c.serial,c.info].join('|')).trim();
  // Encode the entire key rather than relying on a short hash that can collide.
  const bytes=new TextEncoder().encode(source);
  const encoded=btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  return 'auto-'+encoded;
}
function cardKey(c){return String(c.id??'').trim()||legacyCardKey(c);}
function cardUrl(c){
  const url=new URL(location.href);
  url.search='';url.hash='';
  url.searchParams.set('card',cardKey(c));
  return url.href;
}
function updateCardUrl(c){
  const url=new URL(location.href);
  if(c)url.searchParams.set('card',cardKey(c));else url.searchParams.delete('card');
  try{history.replaceState(history.state,'',url);}catch{}
}
function openLinkedCard(){
  const key=new URL(location.href).searchParams.get('card');
  if(!key)return;
  const matches=cards.filter(c=>cardKey(c)===key||legacyCardKey(c)===key||(Array.isArray(c.aliases)&&c.aliases.includes(key)));
  if(matches.length===1)openLb(matches[0]);
  else {$('#stat').textContent=matches.length?t("Link card chưa xác định duy nhất. Vui lòng tìm card trong bộ sưu tập."):t("Card này không còn trong bộ sưu tập hoặc đường dẫn không còn hợp lệ.");updateCardUrl(null);}
}
function drawTabs(){
  const m=new Map();ALWAYS.forEach(x=>m.set(x.toLowerCase(),x));
  cards.forEach(c=>{const x=sp(c);if(x&&!m.has(x.toLowerCase()))m.set(x.toLowerCase(),x)});
  labels={};const box=$('#tabs');box.textContent='';
  const mk=(key,label,tip)=>{if(key!=='all')labels[key]=label;const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.key=key;b.setAttribute('aria-selected',String(tab===key));b.textContent=t(label);if(tip)b.title=tip;b.onclick=()=>{tab=key;render()};box.append(b)};
  mk('all','ALL');m.forEach((label,key)=>mk(key,label));
}
  
const normalizeSearch = value =>
    String(value ?? '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .trim();

function matchesSearch(card, query) {
    const keywords = normalizeSearch(query)
        .split(/\s+/)
        .filter(Boolean);

    const searchable = normalizeSearch([
        card.name,
        card.brand,
        card.season,
        card.info,
        card.set, card.serial, card.type, card.grade, card.team, card.id,
        card.sport,
        sp(card),
        sp(card).toLowerCase() === 'football' ? 'bóng đá soccer' : '',
        sp(card).toLowerCase() === 'f1' ? 'Formula 1' : '',
        SL[st(card)], statusLabel(st(card)), (translations[SL[st(card)]]||[]), typesOf(card).flatMap(v=>translations[v]||[v]), translations[norm(card.team)]||[],
        card.price
    ].filter(v => v != null).join(' '));

    return keywords.every(
        keyword => searchable.includes(keyword)
    );
}

// Dates are calendar dates in Vietnam; undated cards fall back to JSON order.
const DAY=86400000;
function dateValue(c){
  const date=String(c.dateAdded??'');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return null;
  const t=Date.parse(date+'T00:00:00Z');
  return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===date?t:null;
}
function vietnamToday(){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const get=type=>parts.find(p=>p.type===type).value;
  return Date.UTC(+get('year'),+get('month')-1,+get('day'));
}
function isNew(c){const t=dateValue(c);if(t===null)return false;const age=(vietnamToday()-t)/DAY;return age>=0&&age<7;}
function recentCompare(a,b){return (dateValue(b)??-Infinity)-(dateValue(a)??-Infinity)||a.i-b.i;}
function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e;}
function thumbPath(c){
  if(c.thumbnail)return c.thumbnail;
  if(!c.img||!/^SportCards\//i.test(c.img))return '';
  return 'thumbnails/'+c.img.split('/').pop().replace(/\.[^.]+$/,'.webp');
}
function imageFor(c,lazy=true){
  const im=element('img');im.loading=lazy?'lazy':'eager';im.decoding='async';
  if(!lazy)im.fetchPriority='high';
  im.alt=c.name||t('Sports card');
  const thumbnail=thumbPath(c),original=c.img||'';
  let usedFallback=!thumbnail||thumbnail===original;
  im.addEventListener('load',()=>{im.parentElement?.classList.remove('loading-image','image-unavailable');});
  im.addEventListener('error',()=>{
    if(!usedFallback&&original){usedFallback=true;im.src=encodeURI(original);return;}
    im.parentElement?.classList.remove('loading-image');im.parentElement?.classList.add('image-unavailable');
  });
  im.src=encodeURI(thumbnail||original);return im;
}
const filterIds=['brandFilter','teamFilter','typeFilter','seasonFilter','minPrice','maxPrice'];
const typesOf=c=>Array.isArray(c.type)?c.type.map(String):c.type?[String(c.type)]:['Other'];
const norm=v=>String(v??'').trim();
function fillFilters(){
  const options={brandFilter:cards.map(c=>norm(c.brand)),teamFilter:cards.map(c=>norm(c.team)||'Unspecified'),typeFilter:cards.flatMap(typesOf),seasonFilter:cards.map(c=>norm(c.season))};
  for(const [id,values] of Object.entries(options)){
    const select=$('#'+id);for(const value of [...new Set(values.filter(Boolean))].sort((a,b)=>a.localeCompare(b))){const opt=element('option','',t(value));opt.value=value;select.append(opt);}
  }
}
function translateFilterOptions(){for(const id of filterIds.slice(0,4)){for(const opt of $("#"+id).options){if(opt.value)opt.textContent=t(opt.value);}}}
function advancedCount(){return filterIds.filter(id=>$('#'+id).value!=='').length;}
function advancedMatch(c){
  const val=id=>$('#'+id).value;
  if(val('brandFilter')&&norm(c.brand)!==val('brandFilter'))return false;
  if(val('teamFilter')&&(norm(c.team)||'Unspecified')!==val('teamFilter'))return false;
  if(val('typeFilter')&&!typesOf(c).includes(val('typeFilter')))return false;
  if(val('seasonFilter')&&norm(c.season)!==val('seasonFilter'))return false;
  const lo=val('minPrice'),hi=val('maxPrice');
  if(lo!==''||hi!==''){
    if(st(c)!=='sale'||String(c.cur||'VND').toUpperCase()!=='VND')return false;
    if((lo!==''&&pn(c)<Number(lo))||(hi!==''&&pn(c)>Number(hi)))return false;
  }
  return true;
}
const pocketCache=new Map();
let lastGridKey='',searchTimer;

function makePocket(c){
  const d=element('article','pocket'+(st(c)==='sold'?' sold':''));
  const b=element('button','pic loading-image');b.type='button';b.setAttribute('aria-label',t('Xem lớn: ')+(c.name||t('thẻ')));
  b.append(imageFor(c));if(isNew(c))b.append(element('span','new-label',t('NEW')));
  b.onclick=()=>openLb(c);
  const n=element('div','name',c.name||t('(chưa đặt tên)'));
  const state=st(c),priceWrap=element('div','price-wrap '+(state||'unknown'));
  if(state==='sale')priceWrap.append(element('span','price-state',t('FOR SALE')));
  priceWrap.append(element('span','price',priceTitle(c)),element('span','offer-label',priceHint(c)));
  d.append(b,n,priceWrap);return d;
}
function renderShowcase(){
  $('#totalCards').textContent=cards.length;
  $('#saleCards').textContent=cards.filter(c=>st(c)==='sale').length;
  $('#pcCards').textContent=cards.filter(c=>st(c)==='nfs').length;
  const indexed=cards.map((c,i)=>({...c,i}));
  const featured=indexed.filter(c=>c.featured===true&&st(c)!=='sold')
    .sort((a,b)=>(Number(a.featuredOrder)||999)-(Number(b.featuredOrder)||999)||a.i-b.i).slice(0,2);
  const hg=$('#highlightGrid');hg.replaceChildren();$('#highlights').hidden=!featured.length;
  for(const c of featured){
    const b=element('button','highlight-card');b.type='button';b.setAttribute('aria-label',t('Xem chi tiết ')+(c.name||'card'));
    const media=element('div','highlight-media loading-image');media.append(imageFor(c,false));
    b.append(element('span','highlight-label',t(c.featuredTitle||'Collection Highlight')),media,
      element('span','highlight-name',c.featuredName||c.name||t('Sports card')));
    if(c.featuredDescription)b.append(element('span','highlight-description',c.featuredDescription));
    const link=element('span','highlight-link',t('View card'));link.append(element('span','','↗'));b.append(link);
    b.onclick=()=>openLb(c);hg.append(b);
  }
  const recent=indexed.slice().sort(recentCompare).slice(0,4);
  $('#recent').hidden=!recent.length;$('#recentGrid').replaceChildren(...recent.map(makePocket));
}
function render(){
  if(!$('#tabs').children.length)drawTabs();
  $('#tabs').querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.key===tab)));
  document.querySelectorAll('.chip').forEach(b=>b.setAttribute('aria-pressed',String(status===b.dataset.s)));
  const q=$('#q').value.trim(),s=$('#sort').value;
  $('#clearSearch').hidden=!$('#q').value;
  const count=advancedCount();$('#filterCount').textContent=count?(language==='en'?`(${count} active)`:`(${count} đang áp dụng)`):'';
  $('#resetFilters').hidden=!(tab!=='all'||status||$('#q').value||s!=='orig'||count);
  $('#archiveToggle').setAttribute('aria-pressed',String(status==='sold'));
  $('#archiveToggle').textContent=status==='sold'?t('Back to Collection'):t('View Sold Archive');
  $('#exploreHeading').textContent=status==='sold'?t('Sold Archive'):t('Explore Collection');
  const lo=$('#minPrice').value,hi=$('#maxPrice').value;
  $('#priceNote').textContent=lo!==''&&hi!==''&&Number(lo)>Number(hi)?t('Min price must not exceed max price.'):t('Price range applies only to FOR SALE cards priced in VND.');
  if(!loaded){$('#stat').textContent=loadError?t('Không đọc được file cards.json.'):t('Đang tải danh sách thẻ…');return;}
  const base=cards.map((c,i)=>({...c,i})).filter(c=>(tab==='all'||sp(c).toLowerCase()===tab)&&(!status||st(c)===status));
  const list=base.filter(c=>advancedMatch(c)&&matchesSearch(c,q));
  const by={orig:(a,b)=>a.i-b.i,recent:recentCompare,asc:cmp(1),desc:cmp(-1),name:(a,b)=>(a.name||'').localeCompare(b.name||'','vi')};
  list.sort(by[s]||by.orig);
  const lab=[tab==='all'?'':t(labels[tab]),status?statusLabel(status):''].filter(Boolean).join(' · ');
  $('#stat').textContent=(language==='en'?`Showing ${list.length}/${base.length} cards`:`Hiển thị ${list.length}/${base.length} thẻ`)+(lab?' · '+lab:'')+(q?` · "${q}"`:'');
  const g=$('#grid'),key=JSON.stringify(list.map(cardKey));
  if(key===lastGridKey)return;lastGridKey=key;
  if(!list.length){g.replaceChildren(element('div','empty',t('Không có thẻ nào khớp với bộ lọc.')));return;}
  g.replaceChildren(...list.map(c=>{const id=cardKey(c);if(!pocketCache.has(id))pocketCache.set(id,makePocket(c));return pocketCache.get(id);}));
}
// HVCARDS private analytics — public event sender only, no API credentials.
const hvEventQueue=[];
let hvEventTimer=null;
function hvFlushEvents(){
  if(typeof window.goatcounter?.count!=='function')return false;
  while(hvEventQueue.length){const e=hvEventQueue.shift();try{window.goatcounter.count(e)}catch{}}
  return true;
}
function hvTrack(kind,card=null,value=''){
  try{
    if(location.hostname!=='hvuh12.github.io')return;
    const id=card?encodeURIComponent(cardKey(card)):encodeURIComponent(value);
    const title=card?String(card.name||cardKey(card)):value;
    const event={path:'hv-'+kind+'/'+id,title:kind+' | '+title,event:true,no_session:kind!=='card-view'};
    if(hvEventQueue.length<50)hvEventQueue.push(event);
    if(hvFlushEvents())return;
    if(hvEventTimer===null){let tries=0;hvEventTimer=setInterval(()=>{if(hvFlushEvents()||++tries>=40){clearInterval(hvEventTimer);hvEventTimer=null;hvEventQueue.length=0;}},250);}
  }catch{}
}
let hvLastCard=null;

function openLb(c){
  const id=cardKey(c); if(hvLastCard!==id||!$('#lb').open){hvTrack('card-view',c);hvLastCard=id;}
  const box=$('#lbc'); box.replaceChildren();
  const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
  const header=make('div','detail-header');
  const mark=make('div','detail-mark');
  const logo=make('img');logo.src='assets/hvcards-emblem.webp';logo.alt='';logo.width=42;logo.height=42;
  const markText=make('span','detail-brand-text','HV');markText.append(make('span','','CARDS'));mark.append(logo,markText);
  const x=make('button','','×');x.type='button';x.id='lbx';x.setAttribute('aria-label',t('Đóng chi tiết card'));
  header.append(mark,x);
  const layout=make('div','detail-layout'),media=make('div','detail-media'),info=make('div','detail-info');
  const stage=make('div','detail-stage'),views=make('div','detail-views'),caption=make('p','detail-caption');
  caption.setAttribute('aria-live','polite');
  const im=make('img'); stage.append(im);
  const photos=[
    {src:c.img,label:'Front',description:'Mặt trước · Ảnh gallery'},
    {src:c.back,label:'Back',description:'Mặt sau · Ảnh gallery'},
    {src:c.actual,label:'Actual front',description:'Mặt trước · Ảnh chụp thực tế'},
    {src:c.actualBack,label:'Actual back',description:'Mặt sau · Ảnh chụp thực tế'}
  ].filter(p=>typeof p.src==='string'&&p.src.trim());
  const buttons=[];
  function selectPhoto(i){
    const p=photos[i];if(!p)return;
    im.hidden=false;stage.replaceChildren(im);im.alt=(c.name||'Card')+' – '+t(p.label);im.src=encodeURI(p.src);
    caption.textContent=t(p.description);
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  }
  im.onerror=()=>{im.hidden=true;stage.replaceChildren(make('p','detail-caption',t('Không tải được ảnh.')))};
  photos.forEach((p,i)=>{const b=make('button','',t(p.label));b.type='button';b.onclick=()=>selectPhoto(i);buttons.push(b);views.append(b)});
  if(photos.length)selectPhoto(0);else stage.replaceChildren(make('p','detail-caption',t('Chưa có ảnh card.')));
  media.append(stage,views,caption);
  const state=st(c);
  info.append(make('div','detail-kicker',t(sp(c)||'Sports card')));
  const title=make('h2','',c.name||t('Untitled card'));title.id='detail-title';info.append(title);
  info.append(make('span','detail-status '+state,statusLabel(state)));
  const price=make('div','detail-price '+(state||'unknown'),priceTitle(c));
  price.append(make('span','offer-label',priceHint(c)));info.append(price);
  const specs=make('dl','detail-specs');
  [['Hãng',c.brand],['Đội / CLB',c.team],['Mùa thẻ',c.season],['Bộ thẻ',c.set],['Serial',c.serial],['Loại card',Array.isArray(c.type)?c.type.join(', '):c.type],['Grade',c.grade],['Thông tin',c.info]].forEach(([label,value])=>{
    if(value==null||String(value).trim()==='')return;
    const row=make('div');row.append(make('dt','',t(label)),make('dd','',label==='Loại card'?(Array.isArray(c.type)?c.type.map(t).join(', '):t(String(value))):label==='Đội / CLB'?t(String(value)):String(value)));specs.append(row);
  });
  if(specs.children.length)info.append(specs);
  const actions=make('div','detail-actions');
  function contact(label,url,primary){const a=make('a','detail-action'+(primary?' primary':''),label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.addEventListener('click',()=>hvTrack('contact',c));actions.append(a)}
  if(state!=='sold'){
    contact(state==='sale'?t('Contact to Buy / Trade'):t('Contact Collector'),'https://www.facebook.com/chosancut0610/',true);
  }
  if(state==='sale' && String(c.cur||'VND').toUpperCase()==='VND'){const offer=make('button','detail-action primary',t('Make an Offer'));offer.type='button';offer.onclick=()=>window.hvBeta?.openOffer(c);offer.disabled=!window.hvBeta?.available();actions.append(offer);}
  const copyStatus=make('p','detail-copy-status');copyStatus.setAttribute('role','status');
  const fallback=make('textarea','detail-share-fallback');fallback.readOnly=true;fallback.hidden=true;fallback.setAttribute('aria-label',t('Nội dung để sao chép thủ công'));
  async function copyText(text){
    fallback.hidden=true;copyStatus.textContent='';
    try{await navigator.clipboard.writeText(text);return true}catch{}
    fallback.value=text;fallback.hidden=false;fallback.focus();fallback.select();
    try{if(document.execCommand('copy')){fallback.hidden=true;return true}}catch{}
    copyStatus.textContent=t("Không sao chép tự động được. Hãy nhấn Ctrl+C hoặc dùng chức năng Copy trên điện thoại.");return false;
  }
  function copyButton(label,getText,eventKind){
    const button=make('button','detail-action',label);button.type='button';
    button.onclick=async()=>{const ok=await copyText(getText());copyStatus.textContent=ok?t("Copied!"):copyStatus.textContent;if(ok){hvTrack(eventKind,c);button.textContent=t("Copied!");setTimeout(()=>{button.textContent=label},1600)}};
    actions.append(button);
  }
  if(String(c.name??'').trim())copyButton(t('Copy card name'),()=>String(c.name).trim(),'copy-name');
  copyButton(t('Share card'),()=>cardUrl(c),'share');
  info.append(actions,copyStatus,fallback);
  const hasActual=photos.some(p=>p.label.startsWith('Actual'));
  info.append(make('p','detail-note',t("Ảnh gallery có thể được tăng nét hoặc cân bằng ánh sáng để trưng bày. ")+(hasActual?t("Vui lòng xem ảnh Actual để tham khảo tình trạng thực tế."):t("Ảnh chụp thực tế có thể được cung cấp khi liên hệ."))+t(" Không dùng ảnh đã xử lý để xác định tình trạng card.")));
  layout.append(media,info);box.append(header,layout);
  const sameSport=cards.filter(other=>cardKey(other)!==cardKey(c)&&sp(other).toLowerCase()===sp(c).toLowerCase()&&st(other)!=='sold');
  const score=other=>(c.team&&other.team===c.team?5:0)+(c.brand&&other.brand===c.brand?2:0)+typesOf(c).filter(t=>t!=='Other'&&typesOf(other).includes(t)).length;
  const related=sameSport.filter(other=>score(other)>0).sort((a,b)=>score(b)-score(a)).slice(0,4);
  if(related.length){
    const section=make('section','related');section.append(make('h3','',t('Related Cards')));
    const grid=make('div','related-grid');
    for(const other of related){const b=make('button','related-card');b.type='button';const pic=make('div','related-media loading-image');pic.append(imageFor(other));b.append(pic,make('span','',other.name),make('span','related-state',priceTitle(other)));b.onclick=()=>openLb(other);grid.append(b);}
    section.append(grid);box.append(section);
  }
  $('#lb').setAttribute('aria-labelledby','detail-title');if(!$('#lb').open)$('#lb').showModal();box.scrollTop=0;updateCardUrl(c);
}
$('#lb').onclick=e=>{if(e.target===$('#lb')||e.target.id==='lbx')$('#lb').close()};
$('#lb').addEventListener('close',()=>{hvLastCard=null;updateCardUrl(null)});
$('#q').oninput=()=>{clearTimeout(searchTimer);searchTimer=setTimeout(render,100);};
$('#sort').onchange=render;
function clearSearch(){
  $('#q').value='';
  render();
  $('#q').focus();
}
$('#clearSearch').addEventListener('click',clearSearch);
$('#q').addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#q').value){e.preventDefault();clearSearch();}
});
document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{status=status===b.dataset.s?'':b.dataset.s;render()});
function resetAll(){tab='all';status='';$('#q').value='';$('#sort').value='orig';filterIds.forEach(id=>$('#'+id).value='');}
$('#resetFilters').onclick=()=>{resetAll();render();$('#q').focus();};
$('#archiveToggle').onclick=()=>{const wasSold=status==='sold';resetAll();if(!wasSold)status='sold';render();};
filterIds.forEach(id=>$('#'+id).addEventListener(id.endsWith('Price')?'input':'change',render));
function updateBackTop(){ $('#backTop').hidden=window.scrollY<500; }
window.addEventListener('scroll',updateBackTop,{passive:true});
$('#backTop').onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
updateBackTop();
translateStatic();document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>changeLanguage(b.dataset.lang)));
window.hvStaticCards=fetch('cards.json', {cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})
  .then(d=>{if(!Array.isArray(d))throw new Error('Invalid cards.json');return d})
  .catch(()=>[]);

document.addEventListener('error', e=>{if(e.target?.id==='hvBetaScript'){const b=document.getElementById('hvAccount');b.textContent='Account unavailable';b.disabled=true;}},true);
