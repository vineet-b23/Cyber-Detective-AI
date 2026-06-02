document.addEventListener(
"DOMContentLoaded",
()=>{

const reportCard =
document.getElementById("reportCard");

const statsRaw =
localStorage.getItem("caseStats");

if(!statsRaw){

    reportCard.innerHTML = `

    <div class="no-data">

        <h2>
        No Investigation Data Found
        </h2>

        <p>
        Complete an investigation first.
        </p>

    </div>

    `;

}else{

    const stats =
    JSON.parse(statsRaw);

    const totalCases =
    stats.correct + stats.wrong;

    const accuracy =
    totalCases > 0

    ? Math.round(
        (stats.correct /
        totalCases) * 100
      )

    : 0;

    let rank;

    if(stats.score >= 500){

        rank =
        "MASTER CYBER DETECTIVE";

    }

    else if(stats.score >= 300){

        rank =
        "SENIOR INVESTIGATOR";

    }

    else{

        rank =
        "JUNIOR ANALYST";

    }

    reportCard.innerHTML = `

    <div class="stat-card">

        <h2>
        FINAL PERFORMANCE
        </h2>

        <p>
            Accuracy
            <span>${accuracy}%</span>
        </p>

        <p>
            Total Score
            <span>${stats.score}</span>
        </p>

        <p>
            Correct Cases
            <span>${stats.correct}</span>
        </p>

        <p>
            Wrong Cases
            <span>${stats.wrong}</span>
        </p>

        <p>
            Hints Used
            <span>${stats.hints}</span>
        </p>

        <p>
            Rank
            <span>${rank}</span>
        </p>

    </div>

    `;
}

document
.getElementById("homeBtn")
.addEventListener(
"click",
()=>{

    window.location.href =
    "./index.html";

});

});