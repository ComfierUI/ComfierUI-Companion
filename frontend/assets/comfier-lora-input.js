// LoRA Manager mounts Vue fields separately from LiteGraph customtext widgets.
const field = '.autocomplete-text-widget textarea.text-input,[id^="autocomplete-text-widget-"] textarea';
const suggestions = '.comfy-autocomplete-dropdown';
const popup = '#comfier-prompt-popup';
let active, tap;
function cancel() { tap = null }
function open(el, prompt) {
  if (active === el) return;
  const events = new AbortController();
  const options = {signal:events.signal};
  const read = () => el.value;
  const editor = () => document.querySelector(popup+' textarea');
  const finish = () => {
    events.abort();
    document.documentElement.style.removeProperty('--lm-editor-gap');
    if (active === el) active = null;
    document.documentElement.classList.remove('comfier-lm-edit');
    el.dispatchEvent(new Event('change',{bubbles:true}));
    el.dispatchEvent(new Event('blur'));
  };
  if (!prompt.open({element:el,title:'LoRA',read,finish,write(value) {
    el.value = value;
    const box = editor();
    if (box) el.setSelectionRange(box.selectionStart,box.selectionEnd);
    el.dispatchEvent(new Event('input',{bubbles:true}));
  }})) return;
  active = el;
  document.documentElement.classList.add('comfier-lm-edit');
  const position = () => {
    const panel = document.querySelector(popup);
    if (panel) document.documentElement.style.setProperty('--lm-editor-gap',
      Math.ceil(innerHeight - panel.getBoundingClientRect().top + 6) + 'px');
  };
  position();
  editor()?.addEventListener('input',position,options);
  window.addEventListener('resize',position,options);
  window.visualViewport?.addEventListener('resize',position,options);
  const sync = () => {prompt.syncElement(el); position()};
  el.addEventListener('input',sync,options);
  el.addEventListener('lora-manager:autocomplete-value-changed',sync,options);
  // Selection restores focus to the widget. Route it back to the device editor.
  el.addEventListener('focus',()=>{
    sync();
    editor()?.focus({preventScroll:true});
  },options);
  editor()?.addEventListener('keydown',e=>{
    if (e.isComposing || !['ArrowDown','ArrowUp','Enter','Escape','Tab'].includes(e.key)) return;
    if (![...document.querySelectorAll(suggestions)].some(d=>d.getClientRects().length)) return;
    if (!el.dispatchEvent(new KeyboardEvent('keydown',{key:e.key,code:e.code,cancelable:true,shiftKey:e.shiftKey}))) e.preventDefault();
  },options);
}
window.addEventListener('pointerdown',e=>{
  cancel();
  const el=e.target, prompt=window.__comfierDevice?.prompt;
  if (!prompt || !e.isPrimary || e.button!==0) return;
  if (active && el.closest(suggestions)) { e.preventDefault(); return }
  if (active && el!==active && !el.closest(popup)) prompt.close();
  if (!el.matches(field) || el.disabled || el.readOnly) return;
  e.preventDefault();
  tap={el,prompt,id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp};
},true);
window.addEventListener('pointermove',e=>{
  if(tap && Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>12) cancel();
},true);
for(const type of ['pointercancel','blur','contextmenu']) window.addEventListener(type,cancel);
window.addEventListener('pointerup',e=>{
  const t=tap; cancel();
  if (!t || e.pointerId!==t.id || e.timeStamp-t.t>=550 || !t.el.isConnected ||
      Math.hypot(e.clientX-t.x,e.clientY-t.y)>12 || document.elementFromPoint(e.clientX,e.clientY)!==t.el) return;
  e.preventDefault();
  open(t.el,t.prompt);
},true);
window.addEventListener('click',e=>{ if(active && e.target===active) e.preventDefault() },true);
