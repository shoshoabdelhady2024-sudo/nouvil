let stars=document.getElementById('stars');
let moon=document.getElementById('moon');
let mountains3=document.getElementById('mountains3');
let mountains4=document.getElementById('mountains4');
let river=document.getElementById('river');
let boat=document.getElementById('boat');
let nouvil=document.querySelector('.nouvil');
let main=document.querySelector('.main');

window.onscroll=function(){
let values =scrollY
stars.style.left=values+'px'
moon.style.top=values*3+'px'
mountains3.style.top= values*2+'px'
mountains4.style.top= values*1.5+'px'
river.style.top= values+'px'
boat.style.top= values+'px'
boat.style.left= values*3+'px'
nouvil.style.fontSize= values+'px'
if(scrollY>=70){
    nouvil.style.fontSize= 70+'px'
    nouvil.style.position='fixed' 

}
if(scrollY>=490){
    nouvil.style.display='none' 
}
else{
    nouvil.style.display='block' 
};

if(scrollY>=210){
    mountains3.style.display= 'none'
mountains4.style.display= 'none'
river.style.display= 'none'
moon.style.display= 'none'
boat.style.display= 'none'
}
else{
       mountains3.style.display= 'block'
mountains4.style.display= 'block'
river.style.display= 'block'
moon.style.display= 'block'
boat.style.display= 'block'
};

if(this.scrollY>=127){
    main.style.background='linear-gradient(rgba(48, 162, 255, 1),rgba(13, 92, 211, 1))'

}
else{
    main.style.background='linear-gradient(rgb(25, 0, 26),rgb(12, 0, 14)'
}
console.log(values)
}