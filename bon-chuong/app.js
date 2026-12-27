'use strict';
const $=s=>document.querySelector(s), modal=$('#dialog'),inside=$('#inside'),menu=$('#menu'),menuBtn=$('#menuBtn');
function nav(open){
 menu.classList.toggle('open',open);
 menuBtn.setAttribute('aria-expanded',open);
 menuBtn.setAttribute('aria-label',open?'Đóng menu':'Mở menu');
}
menuBtn.onclick=()=>nav(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!menuBtn.contains(e.target))nav(false)});
const links=[...menu.querySelectorAll('a')];
function activeNav(){
 const active=links.filter(a=>$(a.hash).getBoundingClientRect().top<=150).pop();
 links.forEach(a=>a.classList.toggle('active',a===active));
}
addEventListener('scroll',activeNav,{passive:true});activeNav();
const fb='https://www.facebook.com/nhasachmaodinhle/';
const vov='https://vov2.vov.vn/van-hoa-giai-tri/hieu-sach-cu-khong-gian-sang-tao-mang-nhieu-gia-tri-can-gin-giu-60034.vov2';
const stories=[
 ['Chuyện Nhà sách Mão','Một chỗ ngồi đọc sách','parents',['Từ đầu những năm 1990, bà Phạm Thị Mão và ông Lê Luy đã mang sách ra bán bên hè phố Hà Nội. Khi chuyển lên tầng hai số 5 Đinh Lễ, ông bà bắt đầu với một gian phòng. Sách đầy dần, theo chân người đọc sang những gian bên cạnh.','Có những sinh viên đến mà trong túi chưa đủ tiền mua một cuốn. Bà Mão để các bạn ngồi lại đọc ngay tại nhà sách. Với họ, căn gác trở thành nơi có thể ghé qua giữa hai buổi học.','Nhiều năm sau, một số người quay lại để cảm ơn bà. Có lẽ điều họ nhớ rõ nhất, giữa bao nhiêu đầu sách, là chỗ ngồi bà đã dành cho mình.']],
 ['Sài Gòn Giải Phóng · 21.07.2024','Một tấm ảnh cưới giữa những kệ sách','bride',['Cô dâu, chú rể ngồi mỗi người một bên, trên tay là hai cuốn sách mở. Phía sau họ, sách xếp từ sát mặt sàn lên đến tận trần.','Bức ảnh được đăng trong bài viết của Hà Nguyễn về những hiệu sách cũ. Căn gác trên phố Đinh Lễ đã đi vào album cưới của đôi bạn theo cách giản dị như thế.'],'https://www.sggp.org.vn/tiem-sach-cu-va-gia-tri-van-hoa-lich-su-post750305.html'],
 ['Lời kể của Tạ Thanh Bình · VOV2','Trở lại Mão khi đã là mẹ','binh',['Thuở sinh viên, chị Tạ Thanh Bình thường lên gác đọc sách. Khi trở thành mẹ, giữa công việc và những ngày bận rộn chăm con, chị lại ghé Mão.','Trong cuộc trò chuyện với VOV2, chị kể về cảm giác được gặp lại quãng đời sinh viên của mình khi ngồi giữa những giá sách thân quen.'],vov],
 ['Lời kể của Vũ Văn Vụ · VOV2','13 năm tìm lại món quà của bố','books',['Người quản lý nhà sách Vũ Văn Vụ kể về một vị khách ở Hải Phòng. Một trận lụt đã làm hỏng bộ sách mà bố người khách từng dành dụm tiền mua tặng.','Sau 13 năm tìm kiếm, khi nhận lại được bộ sách, người con bật khóc. Điều giữ người ấy đi tìm suốt ngần ấy năm là ký ức về bố.'],vov],
 ['Người tiếp nối','Lê Ngọc Anh và những kệ sách xanh','father',['Lúc nhỏ, nhìn bố mẹ tất bật từ sáng đến tối, Ngọc Anh nghĩ lớn lên mình sẽ chọn một công việc khác. Nhưng rồi chị chú ý đến cách ông bà lắng nghe từng người khách trước khi chọn cho họ một cuốn sách.','Năm 2017, chị tiếp nối công việc của mẹ. Căn gác có thêm bàn ghế cho độc giả ngồi đọc. Đến tháng 12 năm 2024, hai căn phòng của Almanach House mở ra một cách khác để ở lại lâu hơn với sách.']]
];
const photos=[
 ['friends','Một buổi cùng bạn ghé Mão'],['young','Góc đọc trên gác'],['old','Cùng đọc một trang'],['counter','Chọn sách mang về'],['notes','Lời nhắn ở lại'],['choose','Giữa hai giá sách']
];
const rooms=[['nhacua','Cầu thang giữa hai hàng sách'],['room','Một buổi đọc bên khung cửa'],['details','Màu xanh của tường và ô kính'],['balcony','Nhìn ra phố từ ban công']];
function img(key,alt='',lazy=false){return '<img '+(lazy?'loading="lazy" ':'')+'src="a/'+key+'.webp" alt="'+alt+'">'}
$('#gallery').innerHTML=photos.slice(0,5).map(([key,title],i)=>'<button class="print '+([0,2,3].includes(i)?'tape':'')+'" data-zoom="'+key+'">'+img(key,'',true)+'<span>'+title+'</span></button>').join('');
let group=[],pos=0;
function openPanel(html,label,media=false){
 modal.classList.toggle('media',media);modal.setAttribute('aria-label',label);inside.innerHTML=html;
 if(!modal.open)modal.showModal();modal.scrollTop=0;
}
function photo(key,step=0){
 const from=inside.querySelector(':focus')?.id;
 if(key){
  group=[photos,rooms].find(set=>set.some(x=>x[0]===key))||[...document.querySelectorAll('[data-zoom]')].filter(b=>!b.closest('#gallery,#almanach')).map(b=>[b.dataset.zoom,b.querySelector('img').alt]);
  pos=group.findIndex(x=>x[0]===key)
 }else pos=(pos+step+group.length)%group.length;
 const [name,title]=group[pos];
 openPanel(img(name,title)+'<div class="caption"><button class="circle" id="prev" aria-label="Ảnh trước">←</button><span aria-live="polite">'+(pos+1)+' / '+group.length+' &nbsp; '+title+'</span><button class="circle" id="forward" aria-label="Ảnh tiếp">→</button></div>',title,true);
 $('#prev').onclick=()=>photo(null,-1);$('#forward').onclick=()=>photo(null,1);
 if(from==='prev'||from==='forward')$('#'+from).focus();
}
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{inside.replaceChildren();group=[]};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')nav(false);
 if(modal.open&&group.length&&['ArrowLeft','ArrowRight'].includes(e.key))photo(null,e.key==='ArrowLeft'?-1:1);
});
$('#showPhotos').onclick=()=>photo('friends');
$('#openHouse').onclick=()=>photo('nhacua');
const movies=[['mot-vong-can-gac','Một vòng căn gác'],['loi-ke-nghe-sach','Những ngày làm sách']];
document.addEventListener('click',e=>{
 const hit=e.target.closest('button');if(!hit)return;
 const {zoom,story,film,book}=hit.dataset;
 if(zoom)photo(zoom);
 if(story){
  const [label,title,key,body,url]=stories[story];
  openPanel('<article><div class="tag">'+label+'</div><h3>'+title+'</h3>'+img(key,title)+body.map(p=>'<p>'+p+'</p>').join('')+(url?'<a target="_blank" rel="noopener" class="link" href="'+url+'">Xem nguồn tư liệu ↗</a>':'')+'</article>',title)
 }
 if(film){
  const [slug,title]=movies[film],url='https://marketingvualop-oss.github.io/nha-sach-mao-demo/mao/collected/'+slug+'.mp4';
  openPanel('<video controls playsinline preload="metadata" aria-label="'+title+'" src="'+url+'"></video><div class="caption">'+title+'<a href="'+url+'" rel="noopener" target="_blank" style="color:white;text-decoration:underline">Mở riêng ↗</a></div>',title,true);
  const player=$('video');player.play().catch(()=>{});
 }
 if(book){
  const [id,title,author,cat,price,desc]=books.find(b=>b[0]==book);
  openPanel('<article class="bookinfo">'+img('book-'+id,title)+'<div><div class="tag">'+cat+'</div><h3>'+title+'</h3><b>'+author+'</b><p>'+desc+'</p><p>'+(price?'Giá tham khảo '+money(price):'Liên hệ Mão để hỏi giá')+'</p><a class="btn" href="'+fb+'" target="_blank" rel="noopener">Hỏi Mão về sách ↗</a></div></article>',title)
 }
});
const books=[
 [2,'Một năm một chiếc xe đạp','Martijn Doolaard','Khám phá',159000,'Nhật ký bằng ảnh và lời kể của một người đạp xe từ Amsterdam đến Singapore.'],
 [3,'Ngôi nhà bên bờ biển xanh thẳm','TJ Klune','Văn học',136000,'Một chuyến công tác đưa Linus Baker tới hòn đảo nơi sáu đứa trẻ đặc biệt đang sống.'],
 [4,'Con mèo giữa đám bồ câu','Agatha Christie','Trinh thám',88100,'Một bí ẩn tại trường nữ sinh Meadowbank đưa Hercule Poirot vào cuộc điều tra.'],
 [12,'Tư duy ngược','Nguyễn Anh Dũng','Góc suy ngẫm',69500,'Thử đặt lại những câu hỏi quen thuộc từ một góc nhìn khác.'],
 [1,'The Shadow Keeper','Abi Elphinstone','Văn học',null,'Một chuyến phiêu lưu kỳ ảo cùng Moll và những người bạn. Sách tiếng Anh.'],
 [7,'Sa Môn Không Hải · Tập 1','Yumemakura Baku','Văn học',99000,'Thết yến bầy quỷ Đại Đường. Câu chuyện bắt đầu khi nhà sư Không Hải đến Trường An.'],
 [6,'Sa Môn Không Hải · Tập 2','Yumemakura Baku','Văn học',128000,'Thết yến bầy quỷ Đại Đường. Hành trình lần theo những chuyện kỳ bí giữa kinh thành tiếp diễn.'],
 [8,'Sa Môn Không Hải · Tập 3','Yumemakura Baku','Văn học',100000,'Phần thứ ba của bộ tiểu thuyết Thết yến bầy quỷ Đại Đường.'],
 [9,'Quản trị bằng văn hóa','Giản Tư Trung','Góc suy ngẫm',182500,'Những câu hỏi về cách kiến tạo và tái tạo văn hóa trong một tổ chức.'],
 [10,'Một đời quản trị','Phan Văn Trường','Góc suy ngẫm',160000,'Chuyện về con người và những quyết định quản trị qua trải nghiệm của tác giả.']
];
function money(n){return n.toLocaleString('vi-VN')+' ₫'}
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim();
let filter='Tất cả';
function render(){
 const matches=books.filter(b=>(filter==='Tất cả'||filter===b[3])&&norm(b[1]+' '+b[2]).includes(norm($('#search').value)));
 $('#shelf').innerHTML=matches.map(([id,title,author,cat,price])=>'<button class="book" data-book="'+id+'"><div>'+img('book-'+id,'',true)+'</div><b>'+title+'</b><small>'+author+'</small><span>'+(price?money(price):'Hỏi giá')+'</span></button>').join('');
 $('#empty').hidden=!!matches.length;
 document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===filter));
}
for(const label of ['Tất cả','Văn học','Trinh thám','Khám phá','Góc suy ngẫm']){
 const btn=document.createElement('button');btn.textContent=label;btn.onclick=()=>{filter=label;render()};$('#filters').append(btn)
}
$('#search').oninput=render;
$('#clear').onclick=()=>{$('#search').value='';filter='Tất cả';render();$('#search').focus()};render();
