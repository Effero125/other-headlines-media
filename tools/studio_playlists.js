const P={NK:'North Korea',TR:'Trump:',DD:'The Story Behind',WK:'The Week in',AS:'Asia',US:'USA',EU:'Europe:',RU:'Russia',ME:'Middle East',RD:'24 Hours',SH:'Start Here'};
const ID=location.pathname.split('/')[2];const W=ms=>new Promise(r=>setTimeout(r,ms));const U=async(f,ms=30000)=>{for(let i=0;i<ms/250;i++){const v=f();if(v)return v;await W(250)}return null};
const dd=await U(()=>document.querySelector('ytcp-video-metadata-playlists ytcp-dropdown-trigger'));
dd.scrollIntoView();dd.click();
const dlg=await U(()=>[...document.querySelectorAll('ytcp-playlist-dialog')].find(x=>x.offsetParent&&/Start Here/.test(x.innerText)));
await W(500);const done=[];
for(const k of KEYS){const cb=[...dlg.querySelectorAll('ytcp-checkbox-lit')].find(c=>{const l=(c.getAttribute('aria-label')||c.parentElement?.innerText||c.closest('li, ytcp-ve')?.innerText||'').trim();return l.startsWith(P[k])});
 if(!cb){done.push(k+':?');continue}
 const box=cb.querySelector('[role=checkbox]')||cb;if(box.getAttribute('aria-checked')!=='true'){box.click();await W(300);done.push(k+':+')}else done.push(k+':=')}
[...dlg.querySelectorAll('ytcp-button, button')].find(b=>b.offsetParent&&b.innerText.trim()==='Готово').click();await W(1200);
const save=[...document.querySelectorAll('ytcp-button#save, #save')].find(b=>b.offsetParent);
const dis=save?.hasAttribute('disabled')||save?.getAttribute('aria-disabled')==='true';
if(save&&!dis){save.click();await W(3000)}
return ID+' '+done.join(',')+(save?(dis?' (nothing to save)':' saved'):' NO SAVE BTN')
