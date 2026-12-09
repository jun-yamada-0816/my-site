const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('homepage has voluntary links to the introduction and keeps core actions',()=>{
 const html=read('index.html');
 assert.match(html,/<aside class="hitoiki-teaser"/);
 assert.ok((html.match(/href="hitoiki\.html"/g)||[]).length>=5);
 for(const target of ['#bottle','#lights','#bulletin','#support']) assert.ok(html.includes('href="'+target+'"'));
 assert.ok(html.includes('id="sos-btn"'));
 assert.ok(html.includes('id="from-video"'));
});
test('intro uses local assets, no scripts, no account or data collection',()=>{
 const html=read('hitoiki.html');
 assert.match(html,/公開に向けて準備中/);
 assert.match(html,/href="hitoiki\.css"/);
 assert.match(html,/href="\/"[^>]*>/);
 assert.doesNotMatch(html,/<script\b|<form\b|<iframe\b|apps\.apple\.com|supabase\.co/i);
 assert.match(html,/name="referrer" content="no-referrer"/);
 assert.match(html,/ログイン情報をひと息へ引き継ぐことはありません/);
});
