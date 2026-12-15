
// ==========================================
// GENAI JOURNEY
// Main JavaScript File
// Version 1.0
// ==========================================


// 1. SELECT THE THEME BUTTON

const themeToggle =
    document.getElementById("theme-toggle");


// 2. APPLY THE SELECTED THEME

function applyTheme(theme) {

    const isLight = theme === "light";

    document.body.classList.toggle(
        "light-mode",
        isLight
    );

    if (themeToggle) {

        themeToggle.textContent = isLight
            ? "☾ Dark Mode"
            : "☀ Light Mode";

        themeToggle.setAttribute(
            "aria-pressed",
            String(isLight)
        );
    }
}


// 3. LOAD THE SAVED THEME

let savedTheme = "dark";

try {

    savedTheme =
        localStorage.getItem("theme") || "dark";

} catch (error) {

    console.warn("Theme storage is unavailable.");
}


// 4. APPLY THE SAVED THEME

applyTheme(savedTheme);


// 5. HANDLE THEME BUTTON CLICK

if (themeToggle) {

    themeToggle.addEventListener("click", function () {

        const isLight =
            document.body.classList.contains(
                "light-mode"
            );

        const newTheme =
            isLight ? "dark" : "light";

        applyTheme(newTheme);

        try {

            localStorage.setItem("theme", newTheme);

        } catch (error) {

            console.warn("Unable to save theme.");
        }

    });

}

// 6. APPLICATION STATUS

console.log("GenAI Journey initialized successfully.");


// END OF JAVASCRIPT

// ==========================================
// DYNAMIC LEARNING DASHBOARD
// ==========================================

async function loadDashboard() {

    try {

        // Load roadmap data

        const response = await fetch("data/roadmap.json");

        if (!response.ok) {
            throw new Error("Unable to load roadmap");
        }

        const data = await response.json();


        // Collect all learning topics

        const allTopics = data.phases.flatMap(
            phase => phase.topics
        );


        // Calculate completed topics

        const totalTopics = allTopics.length;

        const completedTopics = allTopics.filter(
            topic => topic.status === "completed"
        ).length;


        // Calculate remaining topics

        const remainingTopics =
            totalTopics - completedTopics;


        // Calculate overall progress

        const progress = totalTopics > 0
            ? ((completedTopics / totalTopics) * 100).toFixed(2)
            : "0.00";


        // Display overall progress

        document.getElementById(
            "overall-progress"
        ).textContent =
            `${progress}% (${completedTopics}/${totalTopics} topics)`;

        // Update Overall Progress Bar

        document.getElementById("overall-progress-bar").style.width =
           parseFloat(document.getElementById("overall-progress").textContent) + "%";
        // Find current learning topic

        let currentTopic = "All topics completed";

        for (const phase of data.phases) {

            const topic = phase.topics.find(
                topic => topic.status === "in_progress"
            );

            if (topic) {

                currentTopic =
                    `${phase.name} - ${topic.name}`;

                break;
            }
        }

        document.getElementById(
            "current-topic"
        ).textContent = currentTopic;


        // Calculate assessment accuracy

        const assessments = data.assessments || [];

        const totalQuestions = assessments.reduce(
            (sum, test) => sum + test.totalQuestions, 0
        );

        const correctAnswers = assessments.reduce(
            (sum, test) => sum + test.correctAnswers, 0
        );

        const accuracy = totalQuestions > 0
            ? `${((correctAnswers / totalQuestions) * 100).toFixed(2)}%`
            : "Not yet assessed";

        document.getElementById(
            "assessment-accuracy"
        ).textContent = accuracy;


        // Display target completion date

        const targetDate = new Date(
            data.learner.targetCompletion + "T00:00:00"
        );

        const formattedDate =
            targetDate.toLocaleDateString("en-IN", {
                month: "long",
                year: "numeric"
            });

        document.getElementById(
            "expected-completion"
        ).textContent =
            `${formattedDate} (Estimated)`;


        // Display statistics in console

        console.log("Total topics:", totalTopics);

        console.log("Completed topics:", completedTopics);

        console.log("Remaining topics:", remainingTopics);

        console.log("Overall progress:", progress + "%");

        console.log("Dashboard loaded successfully");

    } catch (error) {

        console.error("Dashboard error:", error);

        document.getElementById(
            "overall-progress"
        ).textContent = "Unable to load roadmap";

    }
}


// Initialize dashboard

if (document.getElementById("overall-progress")) {
    loadDashboard();
}