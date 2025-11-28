// const ekran=document.getElementById('display')
// const btnn=document.getElementById('btn')
// btnn.addEventListener('click',()=>{
//     ekran.value=('Seyid')
// })

const en=document.getElementById('width')
const uzun=document.getElementById('height')
const divv=document.getElementById('div')
const btn=document.getElementById('btn')


btn.addEventListener('click',()=>{
divv.style.width=en.value
divv.style.height=uzun.value
})