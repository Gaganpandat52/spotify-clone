// console.log("welcome to spotify");

// Initialize the variables
let songindex = 0;
let audioElement = new Audio('song/1.mp3');
let masterplay = document.getElementById('masterplay');
let myprogressbar = document.getElementById('myprogressbar');
let gif = document.getElementById('gif')
let songitem = Array.from(document.getElementsByClassName('songitem'));

let songs = [
{ songName: "humsafar", filepath: "song/1.mp3", coverpath: "cover/1.jpg" }, 
{ songName: "raat ke shikari", filepath: "song/2.mp3", coverpath: "cover/2.jpg" },
{ songName: "mal mal", filepath: "song/3.mp3", coverpath: "cover/3.jpg" },
{ songName: "flower", filepath: "song/4.mp3", coverpath: "cover/4.jpg" },
{ songName: "mil ke baithange", filepath: "song/5.mp3", coverpath: "cover/1.jpg" },
{ songName: "bhaichara", filepath: "song/6.mp3", coverpath: "cover/2.jpg" },
{ songName: "Zamaana Lage", filepath: "song/7.mp3", coverpath: "cover/3.jpg" },
    
]
songitem.forEach((Element, i) =>{
    // console.log(Element, i);
     Element.getElementBytagname('img')[0].src = song[i].coverpath;
     Element.getElementsByClassName('songName')[0].innertext = songs[i].songName;
});

//audioelement.play();

//handle play/pause click
masterplay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterplay.classList.remove('fa-circle-play')
        masterplay.classList.add('fa-pause-circle')
        gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
        masterplay.classList.remove('fa-pause-circle')
        masterplay.classList.add('fa-play-circle')
        gif.style.opacity = 1;
    }
})
//listen to event
audioElement.addEventListener('timeupdate', ()=>{
   
   // update seekbar
   progress = parseInt((audioElement.currentTime/audioElement.duration)* 100)
   
   myprogressbar.value = progress;

})
myprogressbar.addEventListener('change', ()=>{
    audioElement.currentTime = myprogressbar.value * audioElement.duration/100;
});

// container song play 
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songlistplay')).forEach((element) => {
        element.innerHTML = `<span class="timestamp cursor"><i class="fa-regular fa-circle-play"></i></span>`;
    });
    // document.querySelector('.songinfo').innerHTML = `
        // <img src="gif.gif" width="45px" alt="gif" id="gif"> ${songs[songindex].songName}
    // `;
};

document.querySelectorAll('.songlistplay').forEach((element, i) => {
    element.addEventListener('click', () => {
        makeAllPlays();
        songindex = i;
        audioElement.src = songs[songindex].filepath;
        audioElement.currentTime = 0;
        audioElement.play();
        masterplay.classList.remove('fa-circle-play');
        masterplay.classList.add('fa-pause-circle');
        if (gif) gif.style.opacity = 1;
    });
});

// Handle NEXT song
document.getElementById('next').addEventListener('click', () => {
    songindex = (songindex + 1) % songs.length; // Loop back to start
    audioElement.src = songs[songindex].filepath;
    audioElement.currentTime = 0;
    audioElement.play();

    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-pause-circle');

    // Optional: update UI
    document.querySelector('.songinfo').innerHTML = `
        <img src="gif.gif" width="45px" alt="gif" id="gif"> ${songs[songindex].songName}
    `;
});

// Handle PREVIOUS song
document.getElementById('previous').addEventListener('click', () => {
    songindex = (songindex - 1 + songs.length) % songs.length; // Loop back from start
    audioElement.src = songs[songindex].filepath;
    audioElement.currentTime = 0;
    audioElement.play();

    masterplay.classList.remove('fa-circle-play');
    masterplay.classList.add('fa-pause-circle');

    // Optional: update UI
    document.querySelector('.songinfo').innerHTML = `
        <img src="gif.gif" width="45px" alt="gif" id="gif"> ${songs[songindex].songName}
    `;
});
audioElement.addEventListener('ended', () => {
    songindex = (songindex + 1) % songs.length;
    audioElement.src = songs[songindex].filepath;
    audioElement.currentTime = 0;
    audioElement.play();

    document.querySelector('.songinfo').innerHTML = `
        <img src="gif.gif" width="45px" alt="gif" id="gif"> ${songs[songindex].songName}
    `;
});
