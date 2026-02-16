let userScore = 0
let compScore = 0

let userScoreText = document.querySelector('#yourScore').innerText
let compScoreText = document.querySelector('#compScore').innerText

let msg = document.querySelector('#msg')

let choices = document.querySelectorAll('.choice')

let userChoice = 'rock'

choices.forEach((choice) => {
    choice.addEventListener(('click'),()=>{
        userChoice = choice.getAttribute('id')
        showWinner(userChoice)
    })
})

let compChoice = () =>{
    let choices = ['rock','paper','scissors']
    let x = Math.floor(Math.random()*3)
    return (choices[x])
}

let draw = ()=>{
    msg.innerText = 'its a draw !!!'
}

let winner =true
let showWinner= (userChoice)=>{
    if (userChoice === compChoice()){
        draw()
    }
    else{
        if(userChoice==='rock'){
            winner = (compChoice()==='scissors') ? true : false;
        }
        else if(userChoice==='paper'){
            winner = (compChoice() === 'rock') ?true :false
        }
        else{
            winner = (compChoice() === 'paper') ?true :false
        }
        
        if (winner === true){
            userScore += 1
            userScoreText = userScore
            msg.innerText = `you win ${userChoice} beats ${compChoice()}`
        }
        else{
            compScore += 1
            compScoreText = compScore
            msg.innerText = `you lose ${compChoice()} beats ${userChoice}`
        }
    }
}




console.log(userScoreText)