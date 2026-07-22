// ======================================
// ZAHRA'S HEART SYSTEM
// APP LOGIC
// ======================================


const scenes = document.querySelectorAll(".scene");



function showScene(id){

    scenes.forEach(scene=>{

        scene.classList.remove("active");

    });


    document.getElementById(id)
    .classList.add("active");

}





// ======================================
// SCENE 1 - SCAN
// ======================================


const scanBtn =
document.getElementById("scanBtn");


const scanText =
document.getElementById("scanText");



scanBtn.addEventListener("click",()=>{


    scanBtn.style.display="none";


    let messages=[

        "Scanning visitor...",
        "Checking heartbeat...",
        "Analyzing personality...",
        "Searching memories...",
        "Access granted ❤️"

    ];


    let i=0;


    let interval=setInterval(()=>{


        scanText.innerHTML=messages[i];


        i++;


        if(i===messages.length){


            clearInterval(interval);


           setTimeout(()=>{

showScene("profile");

},1000);

        }


    },900);


});







// ======================================
// SCENE 2 - QUIZ
// ======================================


const answers =
document.querySelectorAll(".answer");



answers.forEach(answer=>{


    answer.addEventListener("click",()=>{


        if(answer.classList.contains("correct")){


            answer.innerHTML =
            "Correct ❤️ The system already knew.";


            setTimeout(()=>{


                showScene("scanner");


            },1200);



        }

        else{


            answer.innerHTML =
            "Wrong 😂 Try again";


        }


    });


});








// ======================================
// SCENE 3 - LOVE SLIDER
// ======================================


const range =
document.getElementById("loveRange");


const percentage =
document.getElementById("percentage");


const rangeMessage =
document.getElementById("rangeMessage");



range.addEventListener("input",()=>{


    percentage.innerHTML =
    range.value+"%";


    if(range.value>=100){


        rangeMessage.innerHTML =
        "ERROR: Heart storage exceeded 😂❤️";


    }

    else if(range.value>=80){


        rangeMessage.innerHTML =
        "Danger level: Too much love detected";

    }

    else{


        rangeMessage.innerHTML =
        "Increase it...";

    }


});





document
.getElementById("continueScanner")
.addEventListener("click",()=>{


    showScene("vault");


});







// ======================================
// SCENE 4 - OBJECTS
// ======================================


const objects =
document.querySelectorAll(".object");


let found=0;



objects.forEach(object=>{


    object.addEventListener("click",()=>{


        if(!object.classList.contains("found")){


            object.classList.add("found");

            object.style.background="#d77b9c";


            found++;


        }


        if(found===4){


            document
            .getElementById("roomNext")
            .style.display="inline-block";


        }


    });


});





document
.getElementById("roomNext")
.addEventListener("click",()=>{


    showScene("exam");


});







// ======================================
// SCENE 5 - EXAM
// ======================================


const examAnswers =
document.querySelectorAll(".examAnswer");


const examResult =
document.getElementById("examResult");



examAnswers.forEach(button=>{


    button.addEventListener("click",()=>{


        examResult.innerHTML =
        "Correct answer: Both of us 😂❤️";


    });


});




document
.getElementById("examNext")
.addEventListener("click",()=>{


    showScene("repair");


});







// ======================================
// SCENE 6 - REPAIR HEART
// ======================================


const repairBtn =
document.getElementById("repairBtn");


const repairText =
document.getElementById("repairText");



repairBtn.addEventListener("click",()=>{


    document
    .querySelector(".brokenHeart")
    .innerHTML="❤️";


    repairText.innerHTML=
    "You fixed my heart... even though you were never the reason it broke ❤️";


    setTimeout(()=>{


        showScene("final");


        finalMessage();


    },2500);



});







// ======================================
// FINAL
// ======================================


function finalMessage(){


    let text =
    document.getElementById("finalText");


    let messages=[

        "Searching...",

        "Finding the most valuable thing...",

        "Searching completed.",

        "Result found:",

        "Zahra ❤️"


    ];


    let i=0;


    let interval=setInterval(()=>{


        text.innerHTML=messages[i];


        i++;


        if(i===messages.length){


            clearInterval(interval);


        }


    },1200);


}// ======================================
// ZAHRA PROFILE ROOM
// ======================================


const profileText =
document.getElementById("profileText");


const stats =
document.querySelectorAll(".stat");


stats.forEach(stat=>{


stat.addEventListener("click",()=>{


if(stat.innerHTML.includes("Smile")){


profileText.innerHTML =
"✨ Smile Power: 99%<br>Warning: Can instantly improve my day.";


}


else if(stat.innerHTML.includes("Cute")){


profileText.innerHTML =
"🌸 Cute Level: Dangerous<br>System cannot calculate the maximum level.";


}


else{


profileText.innerHTML =
"💗 Heart Theft: Confirmed<br>Zahra has successfully stolen my heart.";


}


});


});



document
.getElementById("profileNext")
.addEventListener("click",()=>{


showScene("court");


});// ======================================
// HEART COURT
// ======================================


const charges =
document.querySelectorAll(".charge");


let crimes = 0;


charges.forEach(charge=>{


charge.addEventListener("click",()=>{


crimes++;


charge.style.background =
"linear-gradient(135deg,#c76b8a,#f0c27b)";


});


});



document
.getElementById("verdictBtn")
.addEventListener("click",()=>{


const verdict =
document.getElementById("verdict");



if(crimes === 0){


verdict.innerHTML =
"⚠️ The court needs evidence first 😂";


}

else{


verdict.innerHTML =
`
⚖️ VERDICT:

<br><br>

GUILTY ❤️

<br><br>

Punishment:

Stay in my heart forever.

<br><br>

No chance of appeal 😂
`;



setTimeout(()=>{


showScene("quiz");


},4000);



}



});// ======================================
// MEMORY VAULT
// ======================================


const memories =
document.querySelectorAll(".memory");


const memoryText =
document.getElementById("memoryText");


let openedMemories = 0;



const memoryMessages = [

"❤️ Your smile has a way of making my worst days better.",

"🌸 I love the little things you do that you don't even notice.",

"💌 Secret message: No matter what happens, you will always have a special place in my heart."

];



memories.forEach((memory,index)=>{


    memory.addEventListener("click",()=>{


        memory.innerHTML =
        "🔓 Memory Unlocked";


        memoryText.innerHTML =
        memoryMessages[index];


        openedMemories++;


    });


});





document
.getElementById("vaultNext")
.addEventListener("click",()=>{


    if(openedMemories < 3){


        memoryText.innerHTML =
        "🔒 Open all memories first 😉";


        return;


    }


    showScene("future");


});// ======================================
// FUTURE ROOM
// ======================================


const futureCards =
document.querySelectorAll(".futureCard");


const futureText =
document.getElementById("futureText");


const futureMessages = [


"☕ Future detected: Endless coffee conversations and laughing about random things.",


"🎮 Mission unlocked: Playing together and competing like we are not competitive 😂",


"🤗 Hug delivered successfully. Warning: Real hug is still required ❤️",


"💋 Kiss delivery completed. System recommends unlimited updates 💗",


"🌍 Future adventures detected: More memories, more laughs, more beautiful moments."

];



futureCards.forEach((card,index)=>{


    card.addEventListener("click",()=>{


        futureText.innerHTML =
        futureMessages[index];


        if(index === 2){


            createHearts("🤗");


        }


        if(index === 3){


            createHearts("💋");


        }


    });


});





document
.getElementById("futureNext")
.addEventListener("click",()=>{


    showScene("room");


});






// floating emojis effect

function createHearts(symbol){


    for(let i=0;i<12;i++){


        let heart =
        document.createElement("div");


        heart.innerHTML = symbol;


        heart.style.position="fixed";

        heart.style.left =
        Math.random()*100+"vw";


        heart.style.bottom="-50px";


        heart.style.fontSize="35px";


        heart.style.animation=
        "floatUp 3s ease forwards";


        document.body.appendChild(heart);



        setTimeout(()=>{


            heart.remove();


        },3000);



    }


}