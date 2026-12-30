import { services } from '../data/services.js';
export function initContact() {
  const form=document.getElementById('contact-form');
  if (!form) return;
  const controller=new AbortController();
  const lang=document.documentElement.dataset.uiLang;
  const t=(en,ru)=>lang==='ru'?ru:en;
  const selected=new URLSearchParams(location.search).get('service');
  if (services.some(s=>s.id===selected)) form.elements.service.value=selected;
  const result=document.querySelector('.message-result'),output=document.getElementById('message-output');
  form.addEventListener('submit',event=> {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data=new FormData(form);
    const name=String(data.get('name')).trim(),brief=String(data.get('brief')).trim();
    if (!name || brief.length<10) { form.elements[!name?'name':'brief'].setCustomValidity(t('Please add a little more detail.','Пожалуйста, добавьте немного информации.')); form.reportValidity(); return; }
    const chosen=services.find(s=>s.id===data.get('service'));
    const parts=[t(`Hi Kirill! My name is ${name}.`,`Привет, Кирилл! Меня зовут ${name}.`),data.get('company')?.trim()?`${t('Company','Компания')}: ${data.get('company').trim()}`:'',`${t('Service','Услуга')}: ${chosen?chosen.name[lang]:t('Let’s discuss','Обсудим')}`,`${t('Project','Задача')}: ${brief}`,data.get('budget')?.trim()?`${t('Budget','Бюджет')}: ${data.get('budget').trim()}`:'',data.get('timeline')?.trim()?`${t('Timeline','Срок')}: ${data.get('timeline').trim()}`:''];
    output.value=parts.filter(Boolean).join('\n\n');
    result.hidden=false;
    document.querySelector('.copy-status').textContent='';
    document.getElementById('message-title').focus();
  },{signal:controller.signal});
  form.addEventListener('input',event=> { event.target.setCustomValidity?.(''); if (!result.hidden) { result.hidden=true; output.value=''; } },{signal:controller.signal});
  document.getElementById('copy-message').addEventListener('click',async()=> {
    const status=document.querySelector('.copy-status');
    try { await navigator.clipboard.writeText(output.value); status.textContent=t('Copied. You can now paste the message into Telegram.','Скопировано. Теперь вставьте сообщение в Telegram.'); }
    catch { output.focus(); output.select(); status.textContent=t('Select and copy the text manually, then paste it into Telegram.','Скопируйте выделенный текст вручную и вставьте его в Telegram.'); }
  },{signal:controller.signal});
  return ()=>controller.abort();
}
