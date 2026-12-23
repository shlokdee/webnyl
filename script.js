const inp=document.getElementById("song_input");

const playpause=document.getElementById("playpause");
const seeker=document.getElementById("seeker");




const plyr=document.getElementById("player");




const vinyldot=document.getElementById("dot")
vinyldot.style.position="relative"
vinyldot.style.left="0px"
vinyldot.style.top="100px"

function setdotangle(angle){
    //left,top
    //0 deg = 0,100
    //90deg=100,0
    //180deg=200,100
    //270deg=100,200
    //360deg=0 deg same
    //left: sine
    //top: cosine

    //for left

    /*
    var leftangle=angle;
    if (leftangle>180){
        leftangle=360-leftangle
    }
    vinyldot.style.left=`${leftangle/0.9}px`;
    var rightangle=angle;
    if (rightangle<90){
        rightangle=180-rightangle;
    }
    if (rightangle>270){
        rightangle=540-rightangle
    }
    vinyldot.style.top=`${(rightangle-90)/0.9}px`;
*/
    const rad=(angle*Math.PI)/180
    vinyldot.style.left=`${100-100*Math.cos(rad)}px`
    vinyldot.style.top=`${100-100*Math.sin(rad)}px`




}

inp.addEventListener('change', function(event){
    const file=event.target.files[0];
    objurl=URL.createObjectURL(file);
    plyr.src=objurl;
})

playpause.addEventListener('click', ()=>{
    if (plyr.paused){
        plyr.play();
        playpause.textContent="Pause"
    }else{
        plyr.pause()
        playpause.textContent="Play"
    }
})

plyr.addEventListener('timeupdate', ()=>{
    if (plyr.duration){
        const progress=(plyr.currentTime/plyr.duration)*100
        seeker.value=progress;
        setdotangle((progress/100)*360)
    }
})



seeker.addEventListener('input', (e)=>{
    if (plyr.duration){
        const seektime=(e.target.value/100)*plyr.duration;
        plyr.currentTime=seektime;
    }
})

