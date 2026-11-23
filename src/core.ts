import { marked } from 'marked';
import DOMPurify from 'dompurify';
export const KEY='markdown-studio:draft:v1';
export const SAMPLE=`# A little space for big ideas\n\nWrite in **Markdown**. Watch your words take shape.\n\n## Make something worth sharing\n\n- Keep your thoughts together\n- Preview as you write\n- Export a copy whenever you like\n\n> Your words stay in this browser. Export is your backup.\n\n| Feature | Ready |\n| --- | --- |\n| Live preview | Yes |\n| Local draft | Yes |\n\n\`\`\`javascript\nconst idea = "Start writing.";\nconsole.log(idea);\n\`\`\`\n\n[Markdown guide](https://www.markdownguide.org)\n`;
export function renderMarkdown(text:string):string{
 const parsed=marked.parse(text,{async:false,gfm:true,breaks:false}) as string;
 const clean=DOMPurify.sanitize(parsed,{USE_PROFILES:{html:true},FORBID_TAGS:['img','iframe','style','form','input','button','video','audio','source'],FORBID_ATTR:['style','srcset']});
 const doc=new DOMParser().parseFromString(clean,'text/html');
 doc.querySelectorAll('a').forEach(a=>{const href=a.getAttribute('href')||'';if(!/^(https?:\/\/|mailto:|#)/i.test(href)){a.removeAttribute('href');}else{a.setAttribute('target','_blank');a.setAttribute('rel','noopener noreferrer');}});
 return doc.body.innerHTML;
}
export function loadDraft(storage:Pick<Storage,'getItem'>):{text:string;warning:string}{try{const raw=storage.getItem(KEY);if(raw===null)return{text:SAMPLE,warning:''};const draft=JSON.parse(raw);if(draft.version!==1||typeof draft.text!=='string')throw Error();return{text:draft.text,warning:''};}catch{return{text:SAMPLE,warning:'Saved draft unavailable. You can still write and export.'};}}
export function saveDraft(storage:Pick<Storage,'setItem'>,text:string):boolean{try{storage.setItem(KEY,JSON.stringify({version:1,text}));return true;}catch{return false;}}
