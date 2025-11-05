function commonsFile(name){ return 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(name); }
const localPath = 'assets/images/retina/';
const fileNames = [
'Macular_Degeneration.png',
'MacularDegenerationFundus.jpg',
'Macular_hard_drusen.png',
'Macular_Soft_Drusen.jpg',
'Illustration_of_Dry_AMD_(48608255362).jpg',
'Intravitreal_treatment.jpg',
'Retina-OCT800.png',
'Oct_retina.jpg',
'Intermediate_age_related_macular_degeneration.jpg',
'Hard_drusen.png',
'Depiction_of_a_woman_suffering_from_Age-related_Macular_Degeneration_(AMD).png',
'Fundus_geographic_atrophy.jpg',
'Macula_Histology_OCT.jpg',
'Optical_coherence_tomography_of_human_retina.gif',
'Fundus_photograph_of_normal_right_eye.jpg',
'Fundus_photograph_of_normal_left_eye.jpg',
'Amsler_grid_-_age-related_macular_degeneration_EC04.JPG',
'Macular_Hole_side_x_side.jpg',
'SD-OCT_Macula_Cross-Section.png',
'Macular_hole_on_the_right_eye.jpg'
];
const galleryData = { normal: [], dry: [], wet: [], oct: [], treatment: [] };
fileNames.forEach((fname, idx)=>{ const local = localPath + fname; const srcPage = 'https://commons.wikimedia.org/wiki/File:' + fname; let cat = 'normal'; if(/drusen|Drusen|drusen/i.test(fname)) cat='dry'; if(/Intravitreal|treatment/i.test(fname)) cat='treatment'; if(/OCT|Retina-OCT|SD-OCT|Oct_/i.test(fname)) cat='oct'; if(/Degeneration|degeneration|hemorrhage|MacularDegeneration|macular/i.test(fname) && cat==='normal') cat='wet'; const useLocal = false; const src = useLocal ? local : commonsFile(fname); galleryData[cat].push({src:src, ar: fname.replace(/[_-]/g,' '), en: fname, srcPage: srcPage}); });
let lang='ar'; document.addEventListener('DOMContentLoaded', ()=>{ document.getElementById('langBtn').addEventListener('click', ()=>{ lang=(lang==='ar')?'en':'ar'; document.getElementById('langBtn').textContent = (lang==='ar')?'English':'العربية'; updateLanguageUI(); }); updateLanguageUI(); openGalleryTab('normal'); });
function updateLanguageUI(){ document.getElementById('title').textContent = (lang==='ar')? 'التنكس البقعي المرتبط بالسن (AMD)' : 'Age-related Macular Degeneration (AMD)'; document.getElementById('subtitle').textContent = (lang==='ar')? 'نسخة تعمل دون اتصال (باستخدام صور محلية عند توفرها)' : 'Offline-ready version (uses local images when available)'; document.getElementById('galleryTitle').textContent = (lang==='ar')? '📸 معرض الصور – AMD Visual Gallery' : '📸 AMD Visual Gallery'; document.getElementById('aboutTitle').textContent = (lang==='ar')? 'معلومات سريعة' : 'Quick info'; document.getElementById('aboutText').textContent = (lang==='ar')? 'استخدم زر \"معرض الصور\" لعرض صور طبية مرخّصة عن الشبكية وAMD.' : 'Use the Gallery button to view licensed clinical retina images about AMD.'; openGalleryTab(currentTab || 'normal'); }
let currentTab='normal'; function openGallery(){ document.getElementById('gallerySection').style.display='block'; openGalleryTab('normal'); window.scrollTo({top:document.getElementById('gallerySection').offsetTop-10, behavior:'smooth'}); } function goHome(){ document.getElementById('gallerySection').style.display='none'; window.scrollTo({top:0, behavior:'smooth'}); } function openGalleryTab(tabKey){ currentTab=tabKey; const container = document.getElementById('galleryContainer'); container.innerHTML=''; const items = galleryData[tabKey] || []; items.forEach(item=>{ const card=document.createElement('div'); card.className='thumb'; card.innerHTML = `<img src=\"${item.src}\" alt=\"\"><div class=\"meta\"><strong>${(lang==='ar')?item.ar:item.en}</strong><small>${(lang==='ar')?item.en:item.ar}</small><div style=\"margin-top:6px;display:flex;justify-content:space-between;align-items:center\"><button class=\"btn small\" onclick=\"openLightbox(event, '${item.src}', '${escapeHtml(item.ar)}', '${escapeHtml(item.en)}')\">${(lang==='ar')?'تكبير':'Enlarge'}</button><a href=\"${item.srcPage}\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"font-size:13px;color:#2b82c5;text-decoration:none\">${(lang==='ar')?'المصدر / Source':'Source'}</a></div></div>`; container.appendChild(card); }); } function openLightbox(ev, src, ar, en){ ev.stopPropagation(); const lb=document.getElementById('lightbox'); lb.style.display='flex'; document.getElementById('lightboxImg').src=src; document.getElementById('lightboxCaption').innerHTML=(lang==='ar')? unescapeHtml(ar)+ '<br><em style=\"color:#555\">'+unescapeHtml(en) +'</em>' : unescapeHtml(en)+ '<br><em style=\"color:#555\">'+unescapeHtml(ar) +'</em>'; const srcLink = document.getElementById('lightboxSource'); let page='#'; for(const k in galleryData){ for(const it of galleryData[k]){ if(it.src===src){ page=it.srcPage; break; } } } srcLink.href = page; } function closeLightbox(){ document.getElementById('lightbox').style.display='none'; document.getElementById('lightboxImg').src=''; } function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); } function unescapeHtml(s){ return String(s).replace(/&amp;/g,'&').replace(/&quot;/g,'\"').replace(/&#39;/g,\"'\").replace(/&lt;/g,'<').replace(/&gt;/g,'>'); }