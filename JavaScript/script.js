// Define Elemnts & Variables

let bat = document.getElementById('bat-2')
let bowl = document.getElementById('bowl-2')
let wicket = document.getElementById('wicket-2')
let hit = document.getElementById('hit')
let start = document.getElementById('start')
let batHitBall = new Audio("../Sounds/bat hit to bowl.MP3")
let bowled = new Audio("./Sounds/bowled.MP3")
let crowed = new Audio("../Sounds/Sports Stadium Crowd Cheering - Sound Effect for editing.mp3")
let playerFirst = document.getElementById('player-1')
let playerSecond = document.getElementById('player-2')
let p3 = document.getElementById('player-3')
let boundaries = document.getElementById('boundaries')
let finalScore = 0;
let firstPlayerName = document.getElementById('player-1-name')
let secondPlayerName = document.getElementById('player-2-name')
let landingpage = document.getElementById('landing-page')
let firstPlayerBatting = document.getElementById('player-1-batting-checkbox')
let firstPlayerBowling = document.getElementById('player-1-bowling-checkbox')
let secondPlayerBatting = document.getElementById('player-2-batting-checkbox')
let secondPlayerBowling = document.getElementById('player-2-bowling-checkbox')
let firstPlayerTail = document.getElementById('player-1-tail-checkbox')
let firstPlayerHead = document.getElementById('player-1-head-checkbox')
let secondPlayerTail = document.getElementById('player-2-tail-checkbox')
let secondPlayerHead = document.getElementById('player-2-head-checkbox')
let loadingPage = document.getElementById('loading-page')
let finalToss = document.getElementById('final-toss')
let firstPlayerBBChoose = ''
let allPlayerToosChoose = ''
let secondPlayerBBChoose = ''
let tossChoosingPlayer = ''
let targetCheck = ''
let gamestart = ''


// Main Code Write 

setTimeout(() => {
    confirm('To play this game please first fill these inputs and checkboxes and then press S button to start the game & Space Button for move bat')
   

}, 9000);


// machine start for bowling 

function mahcinestart() {

    let ranBowl = Math.ceil(Math.random() * 5)

    if (ranBowl === 2) {
        let width = 107
        bowl.style.margin = `19vw ${width}vw`
        bowl.style.transition = 'all 1.1s'

        setTimeout(() => {
            bowl.style.margin = `13vw 10vw`
            bowl.style.transition = 'all 0s'
        }, 2000);
    }

    if (ranBowl === 0 || ranBowl === 1 || ranBowl === 4 || ranBowl === 5 || ranBowl === 3) {

        let width = 70
        bowl.style.margin = `29vw ${width}vw`
        bowl.style.transition = 'all 1.1s'

        setTimeout(() => {
            let width = 106
            bowl.style.margin = `20vw ${width}vw`
            bowl.style.transition = 'all .6s'
            // bowl.style.transition = 'all .5s'
        }, 600);

        setTimeout(() => {
            bowl.style.margin = `13vw 10vw`
            bowl.style.transition = 'all 0s'
        }, 2000);
    }
}
// setInterval(mahcinestart, 2000)
// Who chose what? bat, bowl or head, tail

setInterval(() => {

    // For Playe 1

    firstPlayerBatting.addEventListener('change', function () {
        // Check if the checkbox is checked
        if (firstPlayerBatting.checked) {
            // console.log('batting');
            firstPlayerBBChoose = ''
            firstPlayerBBChoose = 'bat'
            firstPlayerBowling.checked = false;
        }
    })

    firstPlayerBowling.addEventListener('change', function () {
        // Check if the checkbox is checked
        if (firstPlayerBowling.checked) {
            // console.log('bowling');
            firstPlayerBBChoose = ''
            firstPlayerBBChoose = 'bowl'
            firstPlayerBatting.checked = false;
        }
    })

    firstPlayerHead.addEventListener('change', function () {
        // Check if the checkbox is checked
        if (firstPlayerHead.checked) {
            // console.log('head');
            allPlayerToosChoose = ''
            allPlayerToosChoose = 'Head'
            tossChoosingPlayer = firstPlayerName.value
            firstPlayerTail.checked = false;
        }
    })

    firstPlayerTail.addEventListener('change', function () {
        // Check if the checkbox is checked
        if (firstPlayerTail.checked) {
            // console.log('tail');
            allPlayerToosChoose = ''
            allPlayerToosChoose = 'Tail'
            tossChoosingPlayer = firstPlayerName.value
            firstPlayerHead.checked = false;
        }
    })

    // Second Player Code

    secondPlayerBatting.addEventListener('change', function () {
        // Check if the checkbox is checked
        if (secondPlayerBatting.checked) {
            // console.log('batting');
            secondPlayerBBChoose = ''
            secondPlayerBBChoose = 'bat'
            secondPlayerBowling.checked = false;
        }
    })

    secondPlayerBowling.addEventListener('change', function () {
        // Check if the checkbox is checked
        if (secondPlayerBowling.checked) {
            // console.log('bowling');
            secondPlayerBBChoose = ''
            secondPlayerBBChoose = 'bowl'
            secondPlayerBatting.checked = false;
        }
    })


}, 1);


// Variable Define

let firstPlayerInformation = ''
let SecondPlayerInformation = ''

// for keydown 
document.onkeypress = function (e) {
    //  console.log(e.keyCode)

    // for landing page working

    if (e.keyCode === 115 && firstPlayerName.value != '' && secondPlayerName.value != '' && (firstPlayerBatting.checked != false || firstPlayerBowling.checked != false) && (firstPlayerHead.checked != false || firstPlayerTail.checked != false || secondPlayerHead.checked != false || secondPlayerTail.checked != false) && (secondPlayerBatting.checked != false || secondPlayerBowling.checked != false)) {

        finalToss.style.display = 'block'
        let randToss = Math.floor(Math.random() * 9);
        finalToss.innerText = 'Toss';

        // add information to

        firstPlayerInformation = firstPlayerName.value
        SecondPlayerInformation = secondPlayerName.value

        const results = ['Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', "Tail", 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', 'Tail', 'Head', "Tail"];

        // finalToss.innerText = tossChoosingPlayer + " " + "wins the toss" + " " + "and elects  to" + " " + secondPlayerBBChoose + " " + "first";

        results.forEach((result, index) => {
            setTimeout(() => {
                finalToss.innerText = result;
            }, index * 100);
        });

        setTimeout(() => {
            if ([0, 6, 7, 8].includes(randToss)) {
                finalToss.innerText = 'Tail';

                let whosBattingFirst = ''
                if (allPlayerToosChoose === finalToss.innerText) {

                    if (firstPlayerBBChoose === 'bat') {
                        whosBattingFirst = firstPlayerName.value
                    }
                    if (firstPlayerBBChoose === 'bowl') {
                        whosBattingFirst = secondPlayerName.value
                    }

                }

                if (allPlayerToosChoose !== finalToss.innerText) {

                    if (secondPlayerBBChoose === 'bat') {
                        whosBattingFirst = secondPlayerName.value
                    }
                    if (secondPlayerBBChoose === 'bowl') {
                        whosBattingFirst = firstPlayerName.value
                    }

                }

                if (allPlayerToosChoose !== finalToss.innerText) {
                    if (tossChoosingPlayer === firstPlayerName.value) {
                        tossChoosingPlayer = secondPlayerName.value
                        // console.log("p 2")
                    }
                    else {
                        tossChoosingPlayer = firstPlayerName.value
                        // console.log("p 1")
                    }
                    // console.log(tossChoosingPlayer) 
                }
                setTimeout(() => {
                    // whoWinToss = tossChoosingPlayer
                    finalToss.innerText = tossChoosingPlayer + " " + "wins the toss";
                    finalToss.style.fontSize = '2em'
                    targetCheck = tossChoosingPlayer
                }, 1000);

                setTimeout(() => {
                    playerFirst.innerText = firstPlayerName.value + " " + "Score: 0"
                    playerSecond.innerText = secondPlayerName.value + " " + "Score: 0"
                    landingpage.style.display = 'none'


                    confirm(whosBattingFirst + " " + "start your batting")
                    gamestart = setInterval(mahcinestart, 3000)
                }, 4000);
            } else {
                finalToss.innerText = 'Head';

                let whosBattingFirst = ''
                if (allPlayerToosChoose === finalToss.innerText) {
                    if (firstPlayerBBChoose === 'bat') {
                        whosBattingFirst = firstPlayerName.value
                    }
                    if (firstPlayerBBChoose === 'bowl') {
                        whosBattingFirst = secondPlayerName.value
                    }

                }

                if (allPlayerToosChoose != finalToss.innerText) {

                    if (secondPlayerBBChoose === 'bat') {
                        whosBattingFirst = secondPlayerName.value
                    }
                    if (secondPlayerBBChoose === 'bowl') {
                        whosBattingFirst = firstPlayerName.value
                    }

                }



                if (allPlayerToosChoose != finalToss.innerText) {
                    if (tossChoosingPlayer === firstPlayerName.value) {
                        tossChoosingPlayer = secondPlayerName.value
                        // console.log("p 2")
                    }
                    else {
                        tossChoosingPlayer = firstPlayerName.value
                        // console.log("p 1")
                    }
                    // console.log(tossChoosingPlayer) 
                }

                setTimeout(() => {
                    finalToss.innerText = tossChoosingPlayer + " " + "wins the toss";
                    finalToss.style.fontSize = '2em'
                    targetCheck = tossChoosingPlayer
                }, 1000);
                setTimeout(() => {
                    playerFirst.innerText = firstPlayerName.value + " " + "Score: 0"
                    playerSecond.innerText = secondPlayerName.value + " " + "Score: 0"
                    landingpage.style.display = 'none'

                    confirm(whosBattingFirst + " " + "start your batting")
                    gamestart = setInterval(mahcinestart, 3000)
                }, 7000);
            }
        }, results.length * 100);






    }


    // for bat move

    if (e.keyCode === 32) {
        bat.style.transform = 'rotate(-8deg)'
        // bat.style.margin = '30vw 50vw'
        setTimeout(() => {
            bat.style.transform = 'rotate(-105deg)'
        }, 450);

    }


}




// variable define 

let bowlRect = bowl.getBoundingClientRect()
let batRect = bat.getBoundingClientRect()
let wicketRect = wicket.getBoundingClientRect()
let firstPlayerFinalScore = ''
let secondPlayerFinalScore = ''
let playerfirstBBChoose = ''
let playersecondBBChoose = ''
let targetchoosingPlayer = ''
let p1finalScore = 'p1'
let p2finalScore = 'p2'
let executionCount = 2
let targetCount = 2
let p1UpdatedScore = ''
let p2UpdatedScore = ''
let scoreTester = 1
let targetTester = 1
let conditionBreake = 1
let outchecker = 1
crowed.volume = 0.3;

// for main gaem function 

function startGame() {
    let bowlRect = bowl.getBoundingClientRect()

    crowed.play()

    // let batRect = bat.getBoundingClientRect()
    // console.log('x', bowlRect.x, "top", bowlRect.top)

    // when bowl hit the bat

    if (bowlRect.x < 990 && bowlRect.x > 952 && bat.style.transform === 'rotate(-8deg)') {
        // sound play
        bowlRect.x = 0
        batHitBall.play()


        let dynamicScore = 0

        let ranDir = Math.ceil(Math.random() * 9)

        if (ranDir === 0) {
            bowl.style.margin = `2vw -13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 6
            boundaries.style.display = 'block'
            boundaries.innerText = '6'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }

        if (ranDir === 1) {
            bowl.style.margin = `-29vw 13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 6
            boundaries.style.display = 'block'
            boundaries.innerText = '6'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }

        if (ranDir === 2) {
            bowl.style.margin = `-60vw 13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 6
            boundaries.style.display = 'block'
            boundaries.innerText = '6'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }

        if (ranDir === 3) {
            bowl.style.margin = `-29vw -13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 6
            boundaries.style.display = 'block'
            boundaries.innerText = '6'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }

        if (ranDir === 4) {
            bowl.style.margin = `5vw -13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 4
            boundaries.style.display = 'block'
            boundaries.innerText = '4'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }


        if (ranDir === 5 || ranDir === 6 || ranDir === 7) {
            bowl.style.margin = `16vw -13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 2
            boundaries.style.display = 'block'
            boundaries.innerText = '2'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }

        if (ranDir === 8 || ranDir === 9) {
            bowl.style.margin = `24vw -13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 1
            boundaries.style.display = 'block'
            boundaries.innerText = '1'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }
        // console.log("dy" + " " + dynamicScore + " " + "and" + " " + ranDir + " " + finalScore)
        console.log(dynamicScore, finalScore)
        finalScore += dynamicScore;
        dynamicScore = 0

    }

    // when full toss bowl hit the bat


    if (bowlRect.x > 920 && bowlRect.x < 960 && bowlRect.top > 200 && bowlRect.top < 242 && bat.style.transform === 'rotate(-8deg)') {



        bowlRect.x = 0
        batHitBall.play()

        let dynamicScore = 0

        let ranDir = Math.ceil(Math.random() * 9)

        if (ranDir === 0) {
            bowl.style.margin = `2vw -13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 6
            boundaries.style.display = 'block'
            boundaries.innerText = '6'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }

        if (ranDir === 1) {
            bowl.style.margin = `-29vw 13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 6
            boundaries.style.display = 'block'
            boundaries.innerText = '6'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }

        if (ranDir === 2) {
            bowl.style.margin = `-60vw 13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 6
            boundaries.style.display = 'block'
            boundaries.innerText = '6'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }

        if (ranDir === 3) {
            bowl.style.margin = `-29vw -13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 6
            boundaries.style.display = 'block'
            boundaries.innerText = '6'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }

        if (ranDir === 4) {
            bowl.style.margin = `5vw -13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 4
            boundaries.style.display = 'block'
            boundaries.innerText = '4'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }


        if (ranDir === 5 || ranDir === 6 || ranDir === 7) {
            bowl.style.margin = `16vw -13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 2
            boundaries.style.display = 'block'
            boundaries.innerText = '2'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }

        if (ranDir === 8 || ranDir === 9) {
            bowl.style.margin = `24vw -13vw`
            bowl.style.transition = 'all .2s'
            dynamicScore = 1
            boundaries.style.display = 'block'
            boundaries.innerText = '1'
            setTimeout(() => {
                boundaries.style.display = 'none'
            }, 500);
        }
        // console.log("dy" + " " + dynamicScore + " " + "and" + " " + ranDir + " " + finalScore)

        finalScore += dynamicScore;
        dynamicScore = 0

    }




    // if bowl not hit to bat so thats out

    if (bowlRect.x > 1160) {


        // sound play
        bowled.play()
        if (outchecker === 2) {
            alert("out")
        }
        outchecker = 2
        bowl.style.margin = `13vw 10vw`
        bowl.style.transition = 'all 0s'



        if (conditionBreake === 2) {

            if (firstPlayerBBChoose === 'bat' && secondPlayerBBChoose === 'bat') {
                targetTester = 1
            }
            if (firstPlayerBBChoose === 'bat' && secondPlayerBBChoose === 'bowl') {
                targetTester = 2
            }
            if (secondPlayerBBChoose === 'bat' && firstPlayerBBChoose === 'bowl') {
                targetTester = 2
            }
            if (firstPlayerBBChoose === 'bowl' && secondPlayerBBChoose === 'bowl') {
                targetTester = 1
            }
        }


        // if player 1 or player 2 out then his score add in his ids

        if (tossChoosingPlayer === firstPlayerInformation) {

            if (firstPlayerBBChoose === 'bat' && targetTester === 1) {
                firstPlayerFinalScore = finalScore
                p1finalScore = finalScore
                playerFirst.innerText = firstPlayerName.value + " " + "Scored:" + " " + firstPlayerFinalScore
                let target = finalScore + 1
                clearInterval(gamestart)
                if (targetCount < 3) {
                    targetchoosingPlayer = 'player 1'
                    confirm("out," + " " + firstPlayerInformation + " " + "scored" + " " + firstPlayerFinalScore + " " + "runs and the target for" + " " + SecondPlayerInformation + " " + "is" + " " + target)
                    targetCount = 5
                }
                finalScore = 0
                gamestart = setInterval(mahcinestart, 3000)
            }

            if (firstPlayerBBChoose === 'bat' && targetTester === 2) {
                secondPlayerFinalScore = finalScore
                p2finalScore = finalScore
                playerSecond.innerText = secondPlayerName.value + " " + "Scored:" + " " + secondPlayerFinalScore
                let target = finalScore + 1
                clearInterval(gamestart)
                if (targetCount < 3) {
                    targetchoosingPlayer = 'player 2'
                    confirm("out," + " " + SecondPlayerInformation + " " + "scored" + " " + secondPlayerFinalScore + " " + "runs and the target for" + " " + firstPlayerInformation + " " + "is" + " " + target)
                    targetCount = 5
                }
                finalScore = 0
                gamestart = setInterval(mahcinestart, 3000)
            }


            if (firstPlayerBBChoose === 'bowl' && targetTester === 1) {
                secondPlayerFinalScore = finalScore
                p2finalScore = finalScore
                playerSecond.innerText = secondPlayerName.value + " " + "Scored:" + " " + secondPlayerFinalScore
                let target = finalScore + 1
                clearInterval(gamestart)
                if (targetCount < 3) {
                    targetchoosingPlayer = 'player 2'
                    confirm("out," + " " + SecondPlayerInformation + " " + "scored" + " " + secondPlayerFinalScore + " " + "runs and the target for" + " " + firstPlayerInformation + " " + "is" + " " + target)
                    targetCount = 5
                }
                finalScore = 0
                gamestart = setInterval(mahcinestart, 3000)


            }

            if (firstPlayerBBChoose === 'bowl' && targetTester === 2) {
                firstPlayerFinalScore = finalScore
                p1finalScore = finalScore
                playerFirst.innerText = firstPlayerName.value + " " + "Scored:" + " " + firstPlayerFinalScore
                let target = finalScore + 1
                clearInterval(gamestart)
                if (targetCount < 3) {
                    targetchoosingPlayer = 'player 1'
                    confirm("out," + " " + firstPlayerInformation + " " + "scored" + " " + firstPlayerFinalScore + " " + "runs and the target for" + " " + SecondPlayerInformation + " " + "is" + " " + target)
                    targetCount = 5
                }
                finalScore = 0
                gamestart = setInterval(mahcinestart, 3000)

            }


        }

        if (tossChoosingPlayer === SecondPlayerInformation) {

            if (secondPlayerBBChoose === 'bat' && targetTester === 1) {
                // console.log('second choose bat')
                secondPlayerFinalScore = finalScore
                playerSecond.innerText = secondPlayerName.value + " " + "Scored:" + " " + secondPlayerFinalScore
                p2finalScore = finalScore
                let target = finalScore + 1
                clearInterval(gamestart)
                finalScore = 0
                if (targetCount < 3) {
                    targetchoosingPlayer = 'player 2'
                    confirm("out," + " " + SecondPlayerInformation + " " + "scored" + " " + secondPlayerFinalScore + " " + "runs and the target for" + " " + firstPlayerInformation + " " + "is" + " " + target)
                    targetCount = 5
                }
                gamestart = setInterval(mahcinestart, 3000)


            }

            if (secondPlayerBBChoose === 'bat' && targetTester === 2) {
                // console.log('second choose bat')
                firstPlayerFinalScore = finalScore
                p1finalScore = finalScore
                playerFirst.innerText = firstPlayerName.value + " " + "Scored:" + " " + firstPlayerFinalScore
                let target = finalScore + 1
                clearInterval(gamestart)
                finalScore = 0
                if (targetCount < 3) {
                    targetchoosingPlayer = 'player 1'
                    confirm("out," + " " + firstPlayerInformation + " " + "scored" + " " + firstPlayerFinalScore + " " + "runs and the target for" + " " + SecondPlayerInformation + " " + "is" + " " + target)
                    targetCount = 5
                }
                gamestart = setInterval(mahcinestart, 3000)



            }

            if (secondPlayerBBChoose === 'bowl' && targetTester === 1) {
                // console.log('first choose bat')
                firstPlayerFinalScore = finalScore
                p1finalScore = finalScore
                playerFirst.innerText = firstPlayerName.value + " " + "Scored:" + " " + firstPlayerFinalScore
                let target = finalScore + 1
                clearInterval(gamestart)
                finalScore = 0
                if (targetCount < 3) {
                    targetchoosingPlayer = 'player 1'
                    confirm("out," + " " + firstPlayerInformation + " " + "scored" + " " + firstPlayerFinalScore + " " + "runs and the target for" + " " + SecondPlayerInformation + " " + "is" + " " + target)
                    targetCount = 5
                }
                gamestart = setInterval(mahcinestart, 3000)

            }

            if (secondPlayerBBChoose === 'bowl' && targetTester === 2) {
                // console.log('first choose bat')
                secondPlayerFinalScore = finalScore
                playerSecond.innerText = secondPlayerName.value + " " + "Scored:" + " " + secondPlayerFinalScore
                p2finalScore = finalScore
                let target = finalScore + 1
                clearInterval(gamestart)
                finalScore = 0
                if (targetCount < 3) {
                    targetchoosingPlayer = 'player 2'
                    confirm("out," + " " + SecondPlayerInformation + " " + "scored" + " " + secondPlayerFinalScore + " " + "runs and the target for" + " " + firstPlayerInformation + " " + "is" + " " + target)
                    targetCount = 5
                }
                gamestart = setInterval(mahcinestart, 3000)

            }

            // setInterval(gamestart)
        }


        if (tossChoosingPlayer === firstPlayerInformation) {
            if (executionCount < 3) {
                tossChoosingPlayer = SecondPlayerInformation
                executionCount = 5
            }
        }
        if (tossChoosingPlayer === SecondPlayerInformation) {
            if (executionCount < 3) {
                tossChoosingPlayer = firstPlayerInformation
                executionCount = 5
            }
        }

        if (firstPlayerBBChoose === 'bat' && secondPlayerBBChoose === 'bat') {
            scoreTester = 1
        }
        if (firstPlayerBBChoose === 'bat' && secondPlayerBBChoose === 'bowl') {
            scoreTester = 2
        }
        if (secondPlayerBBChoose === 'bat' && firstPlayerBBChoose === 'bowl') {
            scoreTester = 2
        }
        if (firstPlayerBBChoose === 'bowl' && secondPlayerBBChoose === 'bowl') {
            scoreTester = 1
        }

        conditionBreake = 2

        // console.log(firstPlayerFinalScore)


    }


    // let whoWinToss = tossChoosingPlayer

    // whos score added first or whos batting first

    if (tossChoosingPlayer === firstPlayerInformation) {
        if (firstPlayerBBChoose === 'bat' && scoreTester === 1) {
            // console.log('Player 1 bat')
            playerFirst.innerText = firstPlayerName.value + " " + "Score:" + " " + finalScore;

            playerfirstBBChoose = 'bat'

            // for whos 2nd batting

            if (targetchoosingPlayer === 'player 1') {
                secondPlayerFinalScore = finalScore
            }

            if (targetchoosingPlayer === 'player 2') {
                firstPlayerFinalScore = finalScore
            }


        }

        if (firstPlayerBBChoose === 'bat' && scoreTester === 2) {
            // console.log('Player 1 bat')
            playerSecond.innerText = secondPlayerName.value + " " + "Score:" + " " + finalScore;

            playerfirstBBChoose = 'bat'

            // for whos 2nd batting

            if (targetchoosingPlayer === 'player 1') {
                secondPlayerFinalScore = finalScore
            }

            if (targetchoosingPlayer === 'player 2') {
                firstPlayerFinalScore = finalScore
            }


        }


        if (firstPlayerBBChoose === 'bowl' && scoreTester === 1) {
            playerSecond.innerText = secondPlayerName.value + " " + "Score:" + " " + finalScore;
            playerfirstBBChoose = 'bowl'

            // console.log('Player 1 bowl')

            if (targetchoosingPlayer === 'player 1') {
                secondPlayerFinalScore = finalScore
            }

            if (targetchoosingPlayer === 'player 2') {
                firstPlayerFinalScore = finalScore
            }

        }

        if (firstPlayerBBChoose === 'bowl' && scoreTester === 2) {
            playerFirst.innerText = firstPlayerName.value + " " + "Score:" + " " + finalScore;
            playerfirstBBChoose = 'bowl'

            // console.log('Player 1 bowl')

            if (targetchoosingPlayer === 'player 1') {
                secondPlayerFinalScore = finalScore
            }

            if (targetchoosingPlayer === 'player 2') {
                firstPlayerFinalScore = finalScore
            }

        }

    }

    if (tossChoosingPlayer === SecondPlayerInformation) {
        // console.log(secondPlayerBBChoose)

        if (secondPlayerBBChoose === 'bat' && scoreTester === 1) {
            playerSecond.innerText = secondPlayerName.value + " " + "Score:" + " " + finalScore;
            playersecondBBChoose = 'bat'

            // console.log('Player 2 bat')

            if (targetchoosingPlayer === 'player 1') {
                secondPlayerFinalScore = finalScore
            }

            if (targetchoosingPlayer === 'player 2') {
                firstPlayerFinalScore = finalScore
            }
        }


        if (secondPlayerBBChoose === 'bat' && scoreTester === 2) {
            playerFirst.innerText = firstPlayerName.value + " " + "Score:" + " " + finalScore;
            playersecondBBChoose = 'bat'

            // console.log('Player 2 bat')

            if (targetchoosingPlayer === 'player 1') {
                secondPlayerFinalScore = finalScore
            }

            if (targetchoosingPlayer === 'player 2') {
                firstPlayerFinalScore = finalScore
            }
        }




        if (secondPlayerBBChoose === 'bowl' && scoreTester === 1) {
            playerFirst.innerText = firstPlayerName.value + " " + "Score:" + " " + finalScore;
            playersecondBBChoose = 'bowl'

            // console.log('Player 2 bowl')

            if (targetchoosingPlayer === 'player 1') {
                secondPlayerFinalScore = finalScore
            }

            if (targetchoosingPlayer === 'player 2') {
                firstPlayerFinalScore = finalScore
            }

        }

        if (secondPlayerBBChoose === 'bowl' && scoreTester === 2) {
            playerSecond.innerText = secondPlayerName.value + " " + "Score:" + " " + finalScore;
            playersecondBBChoose = 'bowl'

            // console.log('Player 2 bowl')

            if (targetchoosingPlayer === 'player 1') {
                secondPlayerFinalScore = finalScore
            }

            if (targetchoosingPlayer === 'player 2') {
                firstPlayerFinalScore = finalScore
            }

        }




    }



    // for target check to win 

    if (targetCheck === firstPlayerInformation) {
        if (firstPlayerBBChoose === 'bat') {
            if (secondPlayerFinalScore > firstPlayerFinalScore) {
                setTimeout(() => {
                    alert(SecondPlayerInformation + " " + "won this match by 1 wickets")
                }, 400);
            }

            if (p1finalScore > p2finalScore && p2finalScore != 'p2') {
                let marginRuns = p1finalScore - p2finalScore
                setTimeout(() => {
                    alert(firstPlayerInformation + " " + "won this match by" + " " + marginRuns + " " + "runz")
                }, 400);
            }

            if (p1finalScore === p2finalScore) {
                setTimeout(() => {
                    alert("The match is Tied")
                }, 400);
            }

        }
        if (firstPlayerBBChoose === 'bowl') {
            if (firstPlayerFinalScore > secondPlayerFinalScore) {
                setTimeout(() => {
                    alert(firstPlayerInformation + " " + "won this match by 1 wickets")
                }, 400);
            }


            if (p2finalScore > p1finalScore && p1finalScore != 'p1') {
                let marginRuns = p2finalScore - p1finalScore
                setTimeout(() => {
                    alert(SecondPlayerInformation + " " + "won this match by" + " " + marginRuns + " " + "runz")
                }, 400);
            }

            if (p1finalScore === p2finalScore) {
                setTimeout(() => {
                    alert("The match is Tied")
                }, 400);
            }

        }
    }

    if (targetCheck === SecondPlayerInformation) {
        if (secondPlayerBBChoose === 'bat') {
            if (firstPlayerFinalScore > secondPlayerFinalScore) {
                setTimeout(() => {
                    alert(firstPlayerInformation + " " + "won this match by 1 wickets")
                }, 400);
            }

            if (p2finalScore > p1finalScore && p1finalScore != 'p1') {
                let marginRuns = p2finalScore - p1finalScore
                setTimeout(() => {
                    alert(SecondPlayerInformation + " " + "won this match by" + " " + marginRuns + " " + "runz")
                }, 400);
            }

            if (p1finalScore === p2finalScore) {
                setTimeout(() => {
                    alert("The match is Tied")
                }, 400);
            }

        }
        if (secondPlayerBBChoose === 'bowl') {
            if (secondPlayerFinalScore > firstPlayerFinalScore) {
                setTimeout(() => {
                    alert(SecondPlayerInformation + " " + "won this match by 1 wickets")
                }, 400);
            }
        }

        if (p1finalScore > p2finalScore && p2finalScore != 'p1') {
            let marginRuns = p1finalScore - p2finalScore
            setTimeout(() => {
                alert(firstPlayerInformation + " " + "won this match by" + " " + marginRuns + " " + "runz")
            }, 400);
        }

        if (p1finalScore === p2finalScore) {
            setTimeout(() => {
                alert("The match is Tied")
            }, 400);
        }

    }

}

// for loading page

document.addEventListener("DOMContentLoaded", function () {
    let progress = 0;
    const loadingProgress = document.querySelector('.loading-progress');

    function updateProgress() {
        progress += 1;
        loadingProgress.style.width = progress + '%';

        if (progress < 100) {
            setTimeout(updateProgress, 50); // Adjust the speed as needed
        }
    }

    updateProgress();
});

setTimeout(() => {
    loadingPage.style.display = 'none'
}, 8000);

// Game Start

function game() {
    startGame();
    requestAnimationFrame(game);
}

// Start the animation loop
game()