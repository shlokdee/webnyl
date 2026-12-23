const inp=document.getElementById("song_input");

const playpause=document.getElementById("playpause");
const seeker=document.getElementById("seeker");

const plyr=document.getElementById("player");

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
    }
})



seeker.addEventListener('input', (e)=>{
    if (plyr.duration){
        const seektime=(e.target.value/100)*plyr.duration;
        plyr.currentTime=seektime;
    }
})