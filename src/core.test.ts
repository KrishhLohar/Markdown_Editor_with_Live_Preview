// @vitest-environment jsdom
import{describe,it,expect,vi}from'vitest';import{renderMarkdown,loadDraft,saveDraft,KEY,SAMPLE}from'./core';
describe('Markdown contract',()=>{
 it('renders headings lists tables links and fenced code',()=>{const html=renderMarkdown('# Title\n\n- item\n\n| A | B |\n|---|---|\n|1|2|\n\n```js\nconst x=1;\n```\n\n[link](https://example.com)');for(const tag of ['h1','li','table','pre','code','a'])expect(html).toContain('<'+tag);});
 it('strips active HTML and unsafe links without allowing remote media',()=>{const html=renderMarkdown('<script>alert(1)</script><img src="https://tracker.example/a" onerror="alert(1)"><svg onload="alert(1)"></svg><a href="javascript:alert(1)">bad</a><iframe srcdoc="bad"></iframe><style>body{display:none}</style>');expect(html).not.toMatch(/script|onerror|onload|iframe|<img|<svg|javascript:|<style/);});
 it('adds safe external-link attributes',()=>{const html=renderMarkdown('[ok](https://example.com)');expect(html).toContain('noopener noreferrer');expect(html).toContain('target="_blank"');});
 it('restores the exact saved draft, including empty text',()=>{const data=new Map<string,string>();const store={getItem:(k:string)=>data.get(k)??null,setItem:(k:string,v:string)=>{data.set(k,v);}};expect(loadDraft(store).text).toBe(SAMPLE);expect(saveDraft(store,'# Draft\n')).toBe(true);expect(loadDraft(store).text).toBe('# Draft\n');saveDraft(store,'');expect(loadDraft(store).text).toBe('');});
 it('handles storage failure and malformed records',()=>{expect(saveDraft({setItem:()=>{throw Error('quota');}},'keep')).toBe(false);expect(loadDraft({getItem:()=>{throw Error('denied');}}).warning).not.toBe('');expect(loadDraft({getItem:()=>'{bad'}).warning).not.toBe('');});
});
