
function fun(event){
    var timer = event.target.value;
    localStorage.setItem('Time',timer);
}

var timer= localStorage.getItem('Time')*60;
const Timer = setInterval(function(){
    timer-=1;
    document.getElementsByClassName('min')[0].innerText = parseInt(timer/60); 
    document.getElementsByClassName('sec')[0].innerText = timer%60; 
},1000);
setTimeout(function(){
    clearInterval(Timer);
},timer*1000);


