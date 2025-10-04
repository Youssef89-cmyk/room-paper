//// robot /////
let room = document.getElementById('room');
let paper = document.getElementById('paper');
let scissors = document.getElementById('scissors');
let arrChose =[ room , paper , scissors ];
/////// user ///// 
let room1 = document.getElementById('room1');
let paper1 = document.getElementById('paper1');
let scissors1 = document.getElementById('scissors1');
let cn = document.getElementById('cantent');
let h1 = document.getElementById('h1');
//////////// button user /////
let btnChose = document.getElementById('btnChose');
let btnRoom = document.getElementById('btn-room');
let btnPaper = document.getElementById('btn-paper');
let btnScissors = document.getElementById('btn-scissors');
/// 
let result = '';
let resulRobot = '';
let cant = 0 ;
///
function chose(){
    let arrResult = arrChose[Math.floor(Math.random()*arrChose.length)];

    if(arrResult == room){
        room.classList.remove('hide');
        paper.classList.add('hide');
        scissors.classList.add('hide');
        resulRobot = 'rm'
    }else if(arrResult == paper){
        paper.classList.remove('hide');
        room.classList.add('hide');
        scissors.classList.add('hide');
        resulRobot = 'pr'
    }else if( arrResult == scissors){
        scissors.classList.remove('hide');
        room.classList.add('hide');
        paper.classList.add('hide');
        resulRobot = 'sc'
    }
}

setTimeout(()=>{
    btnChose.classList.remove('hide')
},6800)

btnPaper.onclick = function(){
    paper1.classList.remove('hide');
    room1.classList.add('hide');
    scissors1.classList.add('hide');
    result = 'pr';
    chose()
    d()
}
btnRoom.onclick = function(){
    room1.classList.remove('hide');
    paper1.classList.add('hide');
    scissors1.classList.add('hide');
    result = 'rm';
    chose()
    d()
}
btnScissors.onclick = function(){
    scissors1.classList.remove('hide');
    paper1.classList.add('hide');
    room1.classList.add('hide');
    result = 'sc'
    chose()
    d()
}

function d() {
    if (resulRobot === result) {
        console.log('&pn-8e%');
        h1.innerText = 'draw'
        return;
    } else if (
        (resulRobot === 'rm' && result === 'sc') ||  
        (resulRobot === 'sc' && result === 'pr') ||  
        (resulRobot === 'pr' && result === 'rm')     
    ) {
        console.log("الروبوت فاز");
        cant -- ;
        cn.innerText = cant ;
        h1.innerText = 'You lost'
    } else {
        console.log("المستخدم فاز");
        cant ++ ; 
        cn.innerText = cant;
        h1.innerText = 'You win'
    }
}
