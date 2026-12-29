// SPDX-License-Identifier: MIT
// One in-flow listbox. Repository rows are options, not separate action buttons.
export function createRepositoryDropdown({label='Sites',options=[],onSelect,onBack}) {
 const events=new AbortController(),wrapper=document.createElement('div'),trigger=document.createElement('button'),list=document.createElement('ul');
 wrapper.className='comfier-repository-dropdown';trigger.type='button';trigger.className='comfier-repository-trigger';trigger.textContent=label+' ▾';trigger.setAttribute('aria-label',label);trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');
 list.id='repository-sites-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36));list.setAttribute('role','listbox');list.setAttribute('aria-label',label);list.hidden=true;trigger.setAttribute('aria-controls',list.id);wrapper.append(trigger,list);
 let rows=[],release,removed=false;
 function close(focus=false){if(list.hidden)return false;list.hidden=true;trigger.setAttribute('aria-expanded','false');release?.();release=null;if(focus&&!removed)trigger.focus();return true;}
 function open(){if(removed||trigger.disabled)return;list.hidden=false;trigger.setAttribute('aria-expanded','true');release=onBack?.(()=>close(true));}
 function update(items){if(removed)return;close();list.replaceChildren();rows=[];for(const item of items){const row=document.createElement('li');row.textContent=item.label;row.setAttribute('role','option');row.setAttribute('aria-selected','false');row.tabIndex=-1;row.dataset.value=item.id;row.addEventListener('click',()=>{close(true);onSelect?.(item.id);},{signal:events.signal});list.append(row);rows.push(row);}trigger.disabled=!rows.length;}
 trigger.addEventListener('click',()=>{if(!close())open();},{signal:events.signal});
 wrapper.addEventListener('keydown',event=>{
  if(event.key==='Escape'){if(close(true)){event.preventDefault();event.stopPropagation();}return;}
  if((event.key==='Enter'||event.key===' ')&&rows.includes(event.target)){event.preventDefault();event.target.click();return;}
  if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;event.preventDefault();open();let at=rows.indexOf(document.activeElement);at=event.key==='Home'?0:event.key==='End'?rows.length-1:event.key==='ArrowDown'?(at+1)%rows.length:(at-1+rows.length)%rows.length;rows[at]?.focus();
 },{signal:events.signal});
 document.addEventListener('pointerdown',event=>{if(!wrapper.contains(event.target))close();},{capture:true,signal:events.signal});update(options);
 return {element:wrapper,update,close,remove(){if(removed)return;close();removed=true;events.abort();wrapper.remove();}};
}
let catalog;
export async function repositoryCatalog(){
 if(!catalog)catalog=(async()=>{
  let values;if(window.ComfierApp?.getModelRepositories)values=JSON.parse(window.ComfierApp.getModelRepositories());
  else{const response=await fetch(new URL('../model-repositories.json',import.meta.url));if(!response.ok)throw Error('Cannot load repository sites');values=await response.json();}
  if(!Array.isArray(values)||!values.length||values.some(x=>typeof x.id!=='string'||typeof x.label!=='string'||!/^https:\/\//.test(x.url)))throw Error('Invalid repository catalog');return values;
 })().catch(error=>{catalog=null;throw error;});return catalog;
}
