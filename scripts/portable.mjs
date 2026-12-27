// Produce a local review copy. The regular build retains clean history URLs.
import {build} from 'vite'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const {output}=await build({
 plugins:[{name:'offline-links',enforce:'pre',transform(code,id){
 if(id.endsWith('/src/main.tsx'))return code.replaceAll('BrowserRouter','HashRouter').replace('href="#main"','href="#/#main"').replace('href="/"','href="#/"')
 }}],
 build:{write:false,assetsInlineLimit:200000,rollupOptions:{output:{inlineDynamicImports:true}}}
})
let html=output.find(f=>f.fileName==='index.html').source
const js=output.find(f=>f.type==='chunk').code
const css=output.find(f=>f.fileName.endsWith('.css')).source
html=html.replace(/<script type="module" [^>]*><\/script>/,'').replace(/<link rel="stylesheet" [^>]+>/,()=>'<style>'+css+'</style>').replace('</body>',()=>'<script type="module">'+js.replaceAll('</script','<\\/script')+'</script></body>')
for(const file of ['resumecraft.svg','regintel.svg','icon.svg','mark-light.svg','model-light.webp','model-dark.webp']){
const mime=file.endsWith('svg')?'image/svg+xml':'image/webp'
html=html.replaceAll('/brand/'+file,'data:'+mime+';base64,'+readFileSync('public/brand/'+file,'base64'))
}
for(const name of ["fraunces","plus-jakarta-sans","ibm-plex-mono"])html+="\n<!--"+readFileSync("public/licenses/"+name+".txt","utf8").replaceAll("--","—")+"-->"
mkdirSync('review',{recursive:true})
writeFileSync('review/Binary-Builds.html',html)
