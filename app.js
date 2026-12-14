const $=id=>document.getElementById(id)
$('menu').onclick=()=>$('menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
if($('scene')){
 const slides=[['hero','From factory<br>to door',$('intro').textContent],['unit','Space to<br>grow','Warehouse units and furnished offices at Spur Mill in Reddish, Stockport.']]
 let i=0
 function change(){i=1-i;let [img,title,desc]=slides[i];$('scene').src=img+'.jpg';$('headline').innerHTML=title+'<span>.</span>';$('intro').textContent=desc;[...$('dots').children].forEach((d,j)=>d.classList.toggle('on',i===j))}
 $('prev').onclick=$('next').onclick=change
}
if($('estimate')){
 let summary=''
 const gbp=n=>n.toLocaleString('en-GB',{style:'currency',currency:'GBP'})
 function update(){
 let pal=$('mode').selectedIndex===1
 $('dims').hidden=$('dims').disabled=!pal
 $('qty').step=$('qty').min=pal?'1':'0.01'
 $('measure').textContent=pal?'Pallets':'Volume (m³)'
 if(!$('estimate').checkValidity()){$('cost').textContent='Enter valid quantities to see your estimate.';return}
 let q=+$('qty').value,w=+$('weeks').value,d=['len','wid','ht'].map(x=>+$(x).value),v=pal?q*d[0]*d[1]*d[2]/1e6:q,r=v*2.1
 $('cost').textContent=gbp(r*w)+' excl. VAT for storage\n'+v.toLocaleString('en-GB',{maximumFractionDigits:5})+' m³ · '+gbp(r)+' per week'
 summary='Please quote for '+(pal?q+' pallets ('+d.join(' × ')+' cm each)':q+' m³')+' for '+w+' week(s). '+$('extras').value+'. Sample storage estimate '+gbp(r*w)+' excl. VAT.'
 }
 $('estimate').oninput=update;update()
 $('estimate').onsubmit=e=>{e.preventDefault();update();location.href='contact.html?service=Storage+estimate&estimate='+encodeURIComponent(summary)+'#quote'}
}
if($('quote')){
 const params=new URLSearchParams(location.search)
 if([...$('service').options].some(o=>o.value===params.get('service')))$('service').value=params.get('service')
 $('message').value=(params.get('estimate')||'').slice(0,900)
 $('edit').onclick=()=>document.querySelector('dialog').close()
 $('message').oninput=()=>$('message').setCustomValidity('')
 $('quote').onsubmit=e=>{
 e.preventDefault()
 if(!$('message').value.trim()){$('message').setCustomValidity('Enter your enquiry');$('message').reportValidity();return}
 let subject='SpurStore – '+$('service').value,body=subject+'\n\n'+$('message').value+'\n\n'+$('person').value+'\n'+$('email').value
 $('draft').textContent=body
 $('mail').href='mailto:info@spurstore.co.uk?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 $('chat').href='https://wa.me/447809876979?text='+encodeURIComponent(body)
 document.querySelector('dialog').showModal()
 }
}
