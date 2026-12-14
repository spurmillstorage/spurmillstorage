import {cpSync,readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs'
const base=(process.env.SITE_URL||'').trim().replace(/\/$/,'')
if(base && !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(base)) throw Error('SITE_URL must be an HTTPS origin without a path')
const live=Boolean(base && process.env.VERCEL_ENV==='production')
rmSync('dist',{force:true,recursive:true})
mkdirSync('dist')
const assets=[
  "3pl-warehousing-manchester.html",
  "about.html",
  "app.js",
  "calculator.html",
  "contact.html",
  "container-unloading-manchester.html",
  "ecommerce-fulfilment-manchester.html",
  "furniture-storage-manchester.html",
  "hero.jpg",
  "index.html",
  "logistics.html",
  "pallet-storage-manchester.html",
  "spaces.html",
  "storage.html",
  "style.css",
  "unit.jpg",
  "warehouse-rental-stockport.html"
]
for(const asset of assets) cpSync(asset,'dist/'+asset)
const urls=[]
for(const file of assets.filter(f=>f.endsWith('.html'))){
 const url=base+'/'+(file==='index.html'?'':file)
 let s=readFileSync(file,'utf8').replaceAll('href="index.html"','href="/"')
 if(live){
  urls.push(url)
  const schema={'@context':'https://schema.org','@type':'LocalBusiness',name:'SpurStore',url:base+'/',image:base+'/hero.jpg',telephone:'+447809876979',email:'info@spurstore.co.uk',address:{'@type':'PostalAddress',streetAddress:'Spur Mill, Broadstone Hall Road South, Reddish',addressLocality:'Stockport',addressRegion:'Greater Manchester',postalCode:'SK5 7BY',addressCountry:'GB'},geo:{'@type':'GeoCoordinates',latitude:53.4298893,longitude:-2.1620442}}
  s=s.replace('<meta name="robots" content="noindex">','<link rel="canonical" href="'+url+'">'+(file==='index.html'?'<script type="application/ld+json">'+JSON.stringify(schema)+'</script>':''))
 }
 writeFileSync('dist/'+file,s)
}
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n'+(live?'Sitemap: '+base+'/sitemap.xml\n':''))
if(live)writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('')+'</urlset>')
console.log(live?'Indexable site for '+base:'Review build with noindex')
