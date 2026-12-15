/* ==========================================
   PROGRESS_OS
   Writer Module
   ========================================== */

const addStoryButton = document.getElementById("add-story");

if (addStoryButton) {

    addStoryButton.addEventListener("click", function () {

        window.location.href = "story-editor.html";

    });

}