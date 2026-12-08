
async function loadIntroductions() {
    const response = await fetch("https://intro-form.tommyhost.ing/");

    const all = await response.json();
    const container = document.getElementById("class-container");

    for (const username in all) {
        const student = all[username].introductionData;

        // Create the student profile card.
        const card = document.createElement("article");
        card.classList.add("student-card");

        // Create the student's name.
        const name = document.createElement("h3");
        name.textContent = student.firstName + " " + student.lastName;
        card.appendChild(name);

        // Create the student's picture.
        if (student.img) {
            const picture = document.createElement("img");
            picture.src = student.img;
            picture.alt = student.pictureAlt || "Picture of " + student.firstName;
            card.appendChild(picture);
        }

        // Display the student's mascot.
        const mascot = document.createElement("p");
        mascot.textContent = "Mascot: " + student.adjectives + " " + student.animal;

        // Display the student's quote.
        const quote = document.createElement("p");
        quote.textContent = student.quote ? '"' + student.quote + '"' : "No quote provided";
        quote.style.fontStyle = "italic";
        card.appendChild(quote);

        // Display the quote's author.
        const author = document.createElement("p");
        author.textContent = student.quoteAuthor ? "- " + student.quoteAuthor : "";
        card.appendChild(author);

        // Display the student's personal introduction.
        const introduction = document.createElement("p");
        introduction.textContent = student.personalInfo && student.personalInfo.statement
    ? student.personalInfo.statement
    : "No introduction provided.";
        card.appendChild(introduction);

        // Add the completed card to the page.
        container.appendChild(card);
    }
}

loadIntroductions().catch(function(error) {
    const container = document.getElementById("class-container");
    container.textContent = "Error loading introductions: " + error.message;
    console.error("Error loading introductions:", error);
});
