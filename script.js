const inp=document.getElementById("song_input");
const plyr=document.getElementById("player");

inp.addEventListener('change', function(event){
    const file=event.target.files[0];
    objurl=URL.createObjectURL(file);
    plyr.src=objurl;
})