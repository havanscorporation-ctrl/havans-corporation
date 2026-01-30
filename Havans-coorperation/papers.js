const papersData = {
    math: [
        { title: "Senior Four Mathematics Examination 2026", link: "papers/senior_four_mathematics_examination.pdf" },
        { title: "Senior Three Mathematics Examination 2025", link: "papers/math_senior3_2025.pdf" }
    ],
    physics: [
        { title: "Senior Four Physics Examination 2026", link: "papers/physics_senior4_2026.pdf" }
    ],
    ict: [
        { title: "Senior Four ICT Examination 2026", link: "papers/ict_senior4_2026.pdf" }
    ]
};

function showPapers(subject) {
    const papersListDiv = document.getElementById("papers-list");
    papersListDiv.innerHTML = ""; // clear previous

    if (!papersData[subject]) {
        papersListDiv.innerHTML = "<p>No papers available for this subject.</p>";
        return;
    }

    const ul = document.createElement("ul");
    papersData[subject].forEach(paper => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = paper.link;
        a.textContent = paper.title;
        a.target = "_blank"; // open in new tab
        li.appendChild(a);
        ul.appendChild(li);
    });

    papersListDiv.appendChild(ul);
}
