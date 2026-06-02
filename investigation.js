const GEMINI_API_KEY = "AQ.Ab8RN6ICKxeekgqV_RbPg76kw8hw8KvqGF9I7ioDrwcU_PbGFA";
let currentCase = 0;

let score = 0;
let correctCases = 0;
let wrongCases = 0;
let hintsUsed = 0;
let casesAttempted = 0;

let caseAnswered = false;

const title =
document.getElementById("caseTitle");

const desc =
document.getElementById("caseDescription");

const clues =
document.getElementById("clueList");

const resultBox =
document.getElementById("resultBox");

const scoreDisplay =
document.getElementById("score");


// ===============================
// GEMINI ANALYSIS
// ===============================

async function analyzeWithGemini(
    caseData,
    userAnswer
){

    const prompt = `

You are Detective Nexus,
an elite cybersecurity investigator.

Case Title:
${caseData.title}

Case Description:
${caseData.description}

Evidence:
${caseData.clues.join("\n")}

Reference Solution:
${caseData.answer}

Player Answer:
${userAnswer}

Evaluate the player's answer.

Return EXACTLY in this format:

VERDICT:
CORRECT or INCORRECT

CONFIDENCE:
0-100

EXPLANATION:
Short explanation.

HINT:
Helpful hint if incorrect.

`;

    const response = await fetch(

        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,

        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                contents:[
                    {
                        parts:[
                            {
                                text:prompt
                            }
                        ]
                    }
                ]

            })

        }

    );

    if(!response.ok){

        throw new Error(
            "Gemini API Error"
        );

    }

    const data =
    await response.json();

    return data
    .candidates[0]
    .content
    .parts[0]
    .text;
}


// ===============================
// LOAD CASE
// ===============================

function loadCase(){

    const data =
    cases[currentCase];

    caseAnswered = false;

    title.textContent =
    data.title;

    desc.textContent =
    data.description;

    clues.innerHTML = "";

    data.clues.forEach(clue=>{

        const li =
        document.createElement("li");

        li.textContent =
        clue;

        clues.appendChild(li);

    });

    document
    .getElementById("answerInput")
    .value = "";

    document
    .getElementById("submitBtn")
    .disabled = false;

    document
    .getElementById("nextBtn")
    .style.display = "none";

    resultBox.innerHTML = `

    <h3 style="color:#00ff88">

    Awaiting Analysis...

    </h3>

    <p>

    Review the evidence and
    submit your findings.

    </p>

    `;

}

loadCase();


// ===============================
// SUBMIT ANSWER
// ===============================

document
.getElementById("submitBtn")
.addEventListener(
"click",
async ()=>{

    if(caseAnswered){

        alert(
        "This case has already been analyzed."
        );

        return;

    }

    const answer =
    document
    .getElementById("answerInput")
    .value
    .trim();

    if(!answer){

        alert(
        "Enter your findings first."
        );

        return;

    }

    resultBox.innerHTML = `
    <div class="loader"></div>
    `;

    try{

        const report =
        await analyzeWithGemini(
            cases[currentCase],
            answer
        );

        resultBox.innerHTML = `

        <div class="ai-report">

        ${report}

        </div>

        `;

        const isCorrect =
        /verdict:\s*correct/i
        .test(report);

        if(isCorrect){

            score += 100;

            correctCases++;

            scoreDisplay.textContent =
            score;

        }

        else{

            wrongCases++;

        }

        casesAttempted++;

        caseAnswered = true;

        document
        .getElementById("nextBtn")
        .style.display = "block";

    }

    catch(error){

        console.error(error);

        resultBox.innerHTML = `

        <h3 style="color:red">

        AI CONNECTION FAILED

        </h3>

        <p>

        Unable to contact Gemini.
        Please try again.

        </p>

        `;

    }

}
);


// ===============================
// HINT BUTTON
// ===============================

document
.getElementById("hintBtn")
.addEventListener(
"click",
async ()=>{

    hintsUsed++;

    const caseData =
    cases[currentCase];

    resultBox.innerHTML = `
    <div class="loader"></div>
    `;

    const prompt = `

You are a cybersecurity mentor.

Case:
${caseData.title}

Description:
${caseData.description}

Evidence:
${caseData.clues.join("\n")}

Give ONE subtle hint.

Do not reveal the answer.

`;

    try{

        const response =
        await fetch(

        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,

        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                contents:[
                    {
                        parts:[
                            {
                                text:prompt
                            }
                        ]
                    }
                ]

            })

        }

        );

        const data =
        await response.json();

        const hint =
        data.candidates[0]
        .content.parts[0]
        .text;

        resultBox.innerHTML = `

        <h3 style="color:orange">

        AI HINT

        </h3>

        <p>

        ${hint}

        </p>

        `;

    }

    catch(error){

        console.error(error);

        resultBox.innerHTML = `

        <h3 style="color:red">

        HINT SYSTEM OFFLINE

        </h3>

        <p>

        Please try again.

        </p>

        `;

    }

}
);


// ===============================
// SHOW ANSWER
// ===============================

document
.getElementById("showAnswerBtn")
.addEventListener(
"click",
()=>{

    if(caseAnswered){

        return;

    }

    wrongCases++;

    casesAttempted++;

    caseAnswered = true;

    document
    .getElementById("submitBtn")
    .disabled = true;

    resultBox.innerHTML = `

    <h3 style="color:#00ff88">

    CASE SOLUTION

    </h3>

    <p>

    Correct Answer:

    <b>

    ${cases[currentCase].answer}

    </b>

    </p>

    `;

    document
    .getElementById("nextBtn")
    .style.display = "block";

}
);


// ===============================
// NEXT CASE
// ===============================

document
.getElementById("nextBtn")
.addEventListener(
"click",
()=>{

    currentCase++;

    if(currentCase >= cases.length){

        const bestScore =
        Number(
        localStorage.getItem(
        "bestScore"
        )) || 0;

        if(score > bestScore){

            localStorage.setItem(
                "bestScore",
                score
            );

        }

        localStorage.setItem(

        "caseStats",

        JSON.stringify({

            score:score,

            correct:correctCases,

            wrong:wrongCases,

            hints:hintsUsed,

            attempted:casesAttempted

        })

        );

        window.location.href =
        "results.html";

        return;

    }

    loadCase();

}
);