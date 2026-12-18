const rc=function(){
    const hex = "0123456789ABCDEF"
    let color='#'
    for(let i=0;i<6;i++){
        color+=hex[Math.floor(Math.random()*16)];
        
    }
    return color;
};
let interid;
const startchange=function(){
    if(!interid){
    interid=setInterval(changecolor,1000);
    }
    function changecolor(){ 
        document.body.style.backgroundColor=rc();
    }

}
const stopchange=function(){
    clearInterval(interid);
    interid=null;

}
document.querySelector('#start').addEventListener('click',startchange);
document.querySelector('#stop').addEventListener('click',stopchange);
