

let [hours,minutes,seconds]=[0,0,0];
let display_time=document.getElementById('result');
let timer=null;


const start=document.getElementById('start');
start.addEventListener('click',()=>{
    watchstart();
})

const stop=document.getElementById('stop')
stop.addEventListener('click',()=>{
    stopthewatch();
   
})
const restart=document.getElementById('restart')
restart.addEventListener('click',()=>{
    restartthewatch();
   
})

function stopthewatch(){
    clearInterval(timer);
}

function restartthewatch(){
    clearInterval(timer);
    [hours,minutes,seconds]=[0,0,0];
    display_time.innerHTML="00:00:00";
}


function stopwatch(){
    seconds++;

    if(seconds===60)
     {
        minutes++;
        seconds=0;
         if(minutes===60)
        {
            hours++;
            minutes=0;
        } 
     } 
     display_time.innerText=hours+ ":" +minutes+ ":"+ seconds ;

}
function watchstart(){

    if(timer!==null)
    {
        clearInterval(timer);
    }
    timer=setInterval(stopwatch,1000);
}