/* =====================================================
   ELEMENTS
====================================================== */

const scene1 =
    document.getElementById("scene1");

const scene2 =
    document.getElementById("scene2");

const scene3 =
    document.getElementById("scene3");

const scene4 =
    document.getElementById("scene4");

const scene5 =
    document.getElementById("scene5");

const scene6 =
    document.getElementById("scene6");


const beginButton =
    document.getElementById("beginButton");

const musicButton =
    document.getElementById("musicButton");

const backgroundMusic =
    document.getElementById("backgroundMusic");

const clickSound =
    document.getElementById("clickSound");

const correctSound =
    document.getElementById("correctSound");

const birthdayMusic =
    document.getElementById("birthdayMusic");

const floatingDecorations =
    document.getElementById(
        "floatingDecorations"
    );


/* =====================================================
   SOUND
====================================================== */

let musicPlaying = false;


/* NORMAL SHORT SOUNDS */

function playSound(sound) {

    if (!sound) return;

    sound.currentTime = 0;

    sound.play().catch(() => {});

}


/* =====================================================
   BACKGROUND MUSIC
====================================================== */

function startMusic() {

    if (!backgroundMusic) return;

    backgroundMusic.volume = 0.3;

    backgroundMusic.play()
        .then(() => {

            musicPlaying = true;

            musicButton.textContent = "🔊";

        })
        .catch(error => {

            console.log(
                "Background music could not start:",
                error
            );

        });

}


/* =====================================================
   STOP BACKGROUND MUSIC
====================================================== */

function stopBackgroundMusic() {

    if (!backgroundMusic) return;

    backgroundMusic.pause();

    backgroundMusic.currentTime = 0;

    musicPlaying = false;

}


/* =====================================================
   BIRTHDAY MUSIC
====================================================== */

function startBirthdayMusic() {

    if (!birthdayMusic) {

        console.log(
            "Birthday music element not found."
        );

        return;

    }

    /* Stop normal background music */

    stopBackgroundMusic();


    /* Start birthday music */

    birthdayMusic.currentTime = 0;

    birthdayMusic.volume = 0.75;

    birthdayMusic.play()
        .then(() => {

            console.log(
                "🎂 Birthday music started!"
            );

        })
        .catch(error => {

            console.log(
                "Birthday music could not start:",
                error
            );

        });

}


/* =====================================================
   STOP BIRTHDAY MUSIC
====================================================== */

function stopBirthdayMusic() {

    if (!birthdayMusic) return;

    birthdayMusic.pause();

    birthdayMusic.currentTime = 0;

}


/* =====================================================
   MUSIC BUTTON
====================================================== */

musicButton.addEventListener(
    "click",
    () => {

        /*
         * If birthday music is currently playing,
         * the button controls birthday music.
         */

        if (
            birthdayMusic &&
            !birthdayMusic.paused
        ) {

            birthdayMusic.pause();

            musicButton.textContent = "🔇";

            return;

        }


        /* Normal background music */

        if (musicPlaying) {

            backgroundMusic.pause();

            musicPlaying = false;

            musicButton.textContent = "🔇";

        } else {

            startMusic();

        }

    }
);


/* =====================================================
   SCENE 1
====================================================== */

const lines = [

    document.getElementById("line1"),
    document.getElementById("line2"),
    document.getElementById("line3"),
    document.getElementById("line4")

];

const divider =
    document.getElementById("divider");


setTimeout(() => {

    lines[0].classList.add("show");

},1000);


setTimeout(() => {

    lines[1].classList.add("show");

},2800);


setTimeout(() => {

    lines[2].classList.add("show");

},4600);


setTimeout(() => {

    lines[3].classList.add("show");

},6400);


setTimeout(() => {

    divider.classList.add("show");

},7600);


setTimeout(() => {

    beginButton.classList.add("show");

},8400);


/* SCENE 1 → 2 */

beginButton.addEventListener(
    "click",
    () => {

        playSound(clickSound);

        startMusic();

        scene1.classList.remove("active");

        setTimeout(() => {

            scene2.classList.add("active");

            loadQuestion();

        },1000);

    }
);


/* =====================================================
   SCENE 2 — QUIZ
====================================================== */

const questionElement =
    document.getElementById("question");

const answersElement =
    document.getElementById("answers");

const reactionElement =
    document.getElementById("reaction");

const nextQuestionButton =
    document.getElementById(
        "nextQuestion"
    );

const progressText =
    document.getElementById(
        "progressText"
    );

const progressFill =
    document.getElementById(
        "progressFill"
    );


const questions = [

    {
        question:
            "What is Panda's ultimate comfort food?",

        answers: [
            "🍕 Pizza",
            "🥞 Dosa",
            "🍔 Burger",
            "🍜 Noodles"
        ],

        correct: 1,

        success:
            "Of course! How could anyone forget Panda's dosa? 😂🥞",

        wrong:
            "Hmm... Panda might disagree with you. 😄"
    },

    {
        question:
            "What would Panda choose for a drink?",

        answers: [
            "☕ Coffee",
            "🥤 Rosemilk",
            "🧃 Orange Juice",
            "🥛 Milk"
        ],

        correct: 1,

        success:
            "ROSEMILK! 🥤🐼 You knew that one.",

        wrong:
            "Really? You forgot the legendary rosemilk? 😂"
    },

    {
        question:
            "What makes Panda special?",

        answers: [
            "❤️ Her kindness",
            "🌸 Her sensitive heart",
            "🤝 The way she understands people",
            "✨ All of these"
        ],

        correct: 3,

        success:
            "Exactly. There was never going to be only one answer. ❤️",

        wrong:
            "Close... but Panda has more than one superpower. 🐼"
    },

    {
        question:
            "What does Panda do when someone she cares about is struggling?",

        answers: [
            "🙈 Ignores them",
            "🏃 Runs away",
            "❤️ Listens and encourages them",
            "😂 Makes fun of them"
        ],

        correct: 2,

        success:
            "That's the Panda I know. ❤️",

        wrong:
            "Nope. You know she's the one who stays. 🐼❤️"
    },

    {
        question:
            "What makes someone a sister without sharing blood?",

        answers: [
            "💗 Trust",
            "🤝 Understanding",
            "❤️ Being there for each other",
            "✨ All of these"
        ],

        correct: 3,

        success:
            "Maybe you already know where this story is going... ❤️",

        wrong:
            "Maybe the answer is a little deeper than that. ❤️"
    }

];


let currentQuestion = 0;

let answered = false;


function loadQuestion() {

    answered = false;

    const data =
        questions[currentQuestion];

    questionElement.textContent =
        data.question;

    progressText.textContent =
        `QUESTION ${currentQuestion + 1} OF ${questions.length}`;

    progressFill.style.width =
        `${((currentQuestion + 1) /
        questions.length) * 100}%`;

    answersElement.innerHTML = "";

    reactionElement.textContent = "";

    nextQuestionButton.classList.add(
        "hidden"
    );


    data.answers.forEach(
        (answer,index) => {

            const button =
                document.createElement(
                    "button"
                );

            button.className = "answer";

            button.textContent = answer;

            button.addEventListener(
                "click",
                () => {

                    checkAnswer(
                        button,
                        index
                    );

                }
            );

            answersElement.appendChild(
                button
            );

        }
    );

}


function checkAnswer(
    button,
    selected
) {

    if (answered) return;

    const data =
        questions[currentQuestion];


    if (selected === data.correct) {

        answered = true;

        button.classList.add(
            "correct"
        );

        playSound(correctSound);


        document
            .querySelectorAll(".answer")
            .forEach(item => {

                item.style.pointerEvents =
                    "none";

            });


        reactionElement.textContent =
            data.success;


        setTimeout(() => {

            nextQuestionButton.classList.remove(
                "hidden"
            );

        },500);

    } else {

        button.classList.add("wrong");

        reactionElement.textContent =
            data.wrong;


        setTimeout(() => {

            button.classList.remove(
                "wrong"
            );

        },500);

    }

}


nextQuestionButton.addEventListener(
    "click",
    () => {

        playSound(clickSound);

        currentQuestion++;


        if (
            currentQuestion <
            questions.length
        ) {

            loadQuestion();

        } else {

            scene2.classList.remove(
                "active"
            );

            setTimeout(() => {

                scene3.classList.add(
                    "active"
                );

            },1000);

        }

    }
);


/* =====================================================
   SCENE 3
====================================================== */

const memoryIntro =
    document.getElementById(
        "memoryIntro"
    );

const rememberButton =
    document.getElementById(
        "rememberButton"
    );

const timeline =
    document.getElementById(
        "timeline"
    );

const continueButton =
    document.getElementById(
        "continueButton"
    );


rememberButton.addEventListener(
    "click",
    () => {

        playSound(clickSound);

        memoryIntro.style.opacity = "0";


        setTimeout(() => {

            memoryIntro.style.display =
                "none";

            timeline.classList.add(
                "show"
            );

        },800);

    }
);


continueButton.addEventListener(
    "click",
    () => {

        playSound(clickSound);

        scene3.classList.remove(
            "active"
        );


        setTimeout(() => {

            scene4.classList.add(
                "active"
            );

        },1000);

    }
);


/* =====================================================
   SCENE 4
====================================================== */

const scene4Button =
    document.getElementById(
        "scene4Button"
    );


scene4Button.addEventListener(
    "click",
    () => {

        playSound(clickSound);

        scene4.classList.remove(
            "active"
        );


        setTimeout(() => {

            scene5.classList.add(
                "active"
            );

        },1000);

    }
);


/* =====================================================
   SCENE 5
====================================================== */

const scene5Button =
    document.getElementById(
        "scene5Button"
    );


scene5Button.addEventListener(
    "click",
    () => {

        playSound(clickSound);

        scene5.classList.remove(
            "active"
        );


        setTimeout(() => {

            scene6.classList.add(
                "active"
            );

            startFinalChapter();

        },1000);

    }
);


/* =====================================================
   FINAL CHAPTER
====================================================== */

const finalIntro =
    document.getElementById(
        "finalIntro"
    );

const startFinalButton =
    document.getElementById(
        "startFinalButton"
    );


const finalSteps = [

    document.getElementById(
        "finalStep1"
    ),

    document.getElementById(
        "finalStep2"
    ),

    document.getElementById(
        "finalStep3"
    ),

    document.getElementById(
        "finalStep4"
    ),

    document.getElementById(
        "finalStep5"
    ),

    document.getElementById(
        "finalStep6"
    ),

    document.getElementById(
        "finalStep7"
    )

];


function startFinalChapter() {

    finalIntro.style.display =
        "flex";


    finalSteps.forEach(step => {

        step.classList.remove(
            "active"
        );

    });

}


startFinalButton.addEventListener(
    "click",
    () => {

        playSound(clickSound);

        finalIntro.style.display =
            "none";

        showFinalStep(1);

    }
);


/* =====================================================
   SHOW FINAL STEP
====================================================== */

function showFinalStep(number) {

    playSound(clickSound);


    /* =================================================
       NORMAL MUSIC / BIRTHDAY MUSIC CONTROL
    ================================================= */

    if (number === 5) {

        /*
         * We have reached:
         *
         * HAPPY BIRTHDAY
         * Yaazhisai
         *
         * Stop background music and start
         * the special birthday music.
         */

        startBirthdayMusic();

    }


    if (number !== 5) {

        /*
         * If leaving the birthday card,
         * stop birthday music.
         */

        stopBirthdayMusic();

    }


    finalSteps.forEach(step => {

        step.classList.remove(
            "active"
        );

    });


    const selectedStep =
        finalSteps[number - 1];


    selectedStep.classList.add(
        "active"
    );


    /* BIRTHDAY CELEBRATION */

    if (number === 5) {

        createBirthdayCelebration();

    }


    /* LAST SURPRISE */

    if (number === 7) {

        createBigCelebration();

    }

}


/* =====================================================
   BIRTHDAY FLOATING DECORATIONS
====================================================== */

function createBirthdayCelebration() {

    const symbols = [

        "❤️",
        "💕",
        "💗",
        "💖",
        "✨",
        "🎉",
        "🐼"

    ];


    for (
        let i = 0;
        i < 35;
        i++
    ) {

        setTimeout(() => {

            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "floating-heart";

            item.textContent =
                symbols[
                    Math.floor(
                        Math.random() *
                        symbols.length
                    )
                ];

            item.style.left =
                Math.random() * 100 + "%";

            item.style.fontSize =
                (
                    14 +
                    Math.random() * 18
                ) + "px";

            item.style.animationDuration =
                (
                    5 +
                    Math.random() * 6
                ) + "s";

            floatingDecorations.appendChild(
                item
            );


            setTimeout(() => {

                item.remove();

            },12000);

        },i * 100);

    }

}


/* =====================================================
   BIG FINAL CELEBRATION
====================================================== */

function createBigCelebration() {

    const symbols = [

        "❤️",
        "💖",
        "💕",
        "✨",
        "🎉",
        "🎊",
        "🐼",
        "🌸"

    ];


    for (
        let i = 0;
        i < 70;
        i++
    ) {

        setTimeout(() => {

            const item =
                document.createElement(
                    "div"
                );

            item.className =
                "floating-heart";

            item.textContent =
                symbols[
                    Math.floor(
                        Math.random() *
                        symbols.length
                    )
                ];

            item.style.left =
                Math.random() * 100 + "%";

            item.style.fontSize =
                (
                    14 +
                    Math.random() * 25
                ) + "px";

            item.style.animationDuration =
                (
                    5 +
                    Math.random() * 7
                ) + "s";

            floatingDecorations.appendChild(
                item
            );


            setTimeout(() => {

                item.remove();

            },15000);

        },i * 80);

    }

}


/* =====================================================
   BACKGROUND FLOATING HEARTS
====================================================== */

function createHeart() {

    const heart =
        document.createElement(
            "div"
        );

    heart.className =
        "floating-heart";


    const hearts = [

        "❤️",
        "💕",
        "💗",
        "💖",
        "✨"

    ];


    heart.textContent =
        hearts[
            Math.floor(
                Math.random() *
                hearts.length
            )
        ];


    heart.style.left =
        Math.random() * 100 + "%";


    heart.style.fontSize =
        (
            12 +
            Math.random() * 16
        ) + "px";


    heart.style.animationDuration =
        (
            8 +
            Math.random() * 7
        ) + "s";


    floatingDecorations.appendChild(
        heart
    );


    setTimeout(() => {

        heart.remove();

    },15000);

}


setInterval(
    createHeart,
    1800
);