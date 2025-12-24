var main=document.querySelector('main')
var keyboard=document.querySelector('.keyboard')
var h1=document.querySelector('.current-key h1')

var body=document.body
var audio= new Audio()
const divArray = [];

var arr=''
var keyarr=['Q','W','E','R','T','Y','U','I','O','P','C','V','B','N','M']
var key;
 
keyarr.forEach(function(elem,index){
    key=document.createElement('div')
    key.textContent=elem
    key.classList.add(`key`)
    key.classList.add(`${elem}`)
    key.addEventListener('click',function(){
        playkey(index)
    })

    keyboard.appendChild(key)
    divArray.push(key);
})


body.addEventListener('keydown',function(dets){
        typekey(dets.code)    
})


function typekey(detscode){
    switch(detscode){
        case 'KeyQ': playkey(0)
                        var q=document.querySelector('.Q')
                        q.classList.add('active')
                        setTimeout(()=>{
                        q.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyQ'
                        break;
        case 'KeyW': playkey(1)
                        var w=document.querySelector('.W')
                        w.classList.add('active')
                        setTimeout(()=>{
                        w.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyW';
                        break;
        case 'KeyE': playkey(2)
                        var e=document.querySelector('.E')
                        e.classList.add('active')
                        setTimeout(()=>{
                        e.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyE';
                        break;
        case 'KeyR': playkey(3)
                        var r=document.querySelector('.R')
                        r.classList.add('active')
                        setTimeout(()=>{
                        r.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyR';
                        break;
        case 'KeyT': playkey(4)
                        var t=document.querySelector('.T')
                        t.classList.add('active')
                        setTimeout(()=>{
                        t.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyT';
                        break;
        case 'KeyY': playkey(5)
                        var y=document.querySelector('.Y')
                        y.classList.add('active')
                        setTimeout(()=>{
                        y.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyY';
                        break;
        case 'KeyU': playkey(6)
                        var u=document.querySelector('.U')
                        u.classList.add('active')
                        setTimeout(()=>{
                        u.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyU';
                        break;
        case 'KeyI': playkey(7)
                        var i=document.querySelector('.I')
                        i.classList.add('active')
                        setTimeout(()=>{
                        i.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyI';
                        break;
        case 'KeyO': playkey(8)
                        var o=document.querySelector('.O')
                        o.classList.add('active')
                        setTimeout(()=>{
                        o.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyO';
                        break;
        case 'KeyP': playkey(9)
                        var p=document.querySelector('.P')
                        p.classList.add('active')
                        setTimeout(()=>{
                        p.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyP';
                        break;
        case 'KeyC': playkey(10)
                        var c=document.querySelector('.C')
                        c.classList.add('active')
                        setTimeout(()=>{
                        c.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyC';
                        break;
        case 'KeyV': playkey(11)
                        var v=document.querySelector('.V')
                        v.classList.add('active')
                        setTimeout(()=>{
                        v.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyV';
                        break;
        case 'KeyB': playkey(12)
                        var b=document.querySelector('.B')
                        b.classList.add('active')
                        setTimeout(()=>{
                        b.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyB';
                        break;
        case 'KeyN': playkey(13)
                        var n=document.querySelector('.N')
                        n.classList.add('active')
                        setTimeout(()=>{
                        n.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyN';
                        break;
        case 'KeyM': playkey(14)
                        var m=document.querySelector('.M')
                        m.classList.add('active')
                        setTimeout(()=>{
                        m.classList.remove('active')
                        },200)
                        h1.innerHTML='KeyM';
                        break;
}
}

function playkey(index){
        switch(index){
        case 0: audio.src='./A6.mp3'
                audio.play()
                break;
        case 1: audio.src='./Ab2.mp3'
                audio.play()
                break;
        case 2: audio.src='./Bb3.mp3'
                audio.play()
        break;
                case 3: audio.src='./C1.mp3'
                audio.play()
                break;
        case 4: audio.src='./C5.mp3'
                audio.play()
                break;
        case 5: audio.src='./D6.mp3'
                audio.play()
                break;
        case 6: audio.src='./Db2.mp3'
                audio.play()
                break;
        case 7: audio.src='./Eb3.mp3'
                audio.play()
                break;
        case 8: audio.src='./F4.mp3'
                audio.play()
                break;
        case 9: audio.src='./G5.mp3'
                audio.play()
                break;
        case 10: audio.src='./Gb1.mp3'
                audio.play()
                break;
        case 11: audio.src='./A6.mp3'
                audio.play()
                break;
        case 12: audio.src='./Ab2.mp3'
                audio.play()
                break;
        case 13: audio.src='./Bb3.mp3'
                audio.play()
                break;
        case 14: audio.src='./C1.mp3'
                audio.play()
                break;
        case 15: audio.src='./C5.mp3'
                audio.play()
                break;
    }
}