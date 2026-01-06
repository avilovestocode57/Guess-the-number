let answer=Math.trunc(Math.random()*10)+1

// console.log(answer);
let input_el=document.querySelector('input')
let input_val=0;
let msg=document.querySelector('.comm')
let currentScoreEl=document.querySelector('.current-score')
let highestScoreEl=document.querySelector('.highest-score')
let checkBtnEl=document.querySelector('.check')
let currentScore=10;
let highestScore=0;



const resetGame=function(){
    input_el.disabled=false;
    checkBtnEl.disabled=false;
    currentScore=10;
    currentScoreEl.textContent=String(currentScore)
    answer=Math.trunc(Math.random()*10)+1
    msg.textContent='Pick!😎' 
}

checkBtnEl.addEventListener('click',function(){
    input_val= +input_el.value
    if(!input_val){
        msg.textContent='Too High!📈'
    }
    else if(input_val>answer){
        msg.textContent='Too High!📈'
        
        currentScore--;
        currentScoreEl.textContent=String(currentScore).padStart(2,0)
    }
    else if(input_val<answer){

        msg.textContent='Too Low!📉'
        
        currentScore--;
        currentScoreEl.textContent=String(currentScore).padStart(2,0)
    }
    else{
        msg.textContent='You win!🔥'
       
        currentScoreEl.textContent=String(currentScore).padStart(2,0)

        input_el.disabled=true;
        checkBtnEl.disabled=true;

        if (currentScore>highestScore){
            highestScore=currentScore
            highestScoreEl.textContent=String(highestScore).padStart(2,0)
        }
        
    }
    if (currentScore===0)
        resetGame()
    // else
    // console.log(`Button`);
})


document.querySelector('.new-game').addEventListener('click',function(){
    resetGame()
})


