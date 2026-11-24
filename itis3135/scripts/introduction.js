
const form = document.getElementById("introduction-form");
const mainContent = document.getElementById("main-content");
const coursesContainer = document.getElementById("courses-container");

const defaultImage = "images/IMG_small0849.jpg";
const originalCoursesHTML = coursesContainer.innerHTML;

let uploadedImage = "";

// Escape special HTML characters
function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Escape special XML characters
function escapeXML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

// Add delete buttons to course sections
function addDeleteButtons() {
    document.querySelectorAll(".course-entry").forEach(function (course) {
        if (!course.querySelector(".delete-course")) {
            const deleteButton = document.createElement("button");

            deleteButton.type = "button";
            deleteButton.className = "delete-course";
            deleteButton.textContent = "Delete Course";

            deleteButton.addEventListener("click", function () {
                course.remove();
            });

            course.appendChild(deleteButton);
        }
    });
}

addDeleteButtons();

// Add a new course
document.getElementById("add-course").addEventListener("click", function () {
    const courseDiv = document.createElement("div");

    courseDiv.className = "course-entry";

    courseDiv.innerHTML = `
        <hr>
        <h3>New Course</h3>

        <label>Department:</label>
        <input type="text" name="department"
            placeholder="Example: ITSC" required>

        <label>Course Number:</label>
        <input type="text" name="courseNumber"
            placeholder="Example: 1213" required>

        <label>Course Name:</label>
        <input type="text" name="courseTitle"
            placeholder="Enter the course name" required>

        <label>Reason for Taking:</label>
        <textarea name="reasonForTaking"
            placeholder="Explain why you are taking this course" required></textarea>
    `;

    coursesContainer.appendChild(courseDiv);

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "delete-course";
    deleteButton.textContent = "Delete Course";

    deleteButton.addEventListener("click", function () {
        courseDiv.remove();
    });

    courseDiv.appendChild(deleteButton);
});

// Preview uploaded picture
document.getElementById("picture").addEventListener("change", function (event) {
    const file = event.target.files[0];

    if (file) {
        if (!file.type.startsWith("image/")) {
            alert("Please select an image file.");
            event.target.value = "";
            return;
        }

        const reader = new FileReader();

        reader.onload = function () {
            uploadedImage = reader.result;
            document.getElementById("picture-preview").src = uploadedImage;
        };

        reader.readAsDataURL(file);
    }
});

// Clear form
document.getElementById("clear-form").addEventListener("click", function () {
    form.querySelectorAll("input, textarea").forEach(function (field) {
        field.value = "";
    });

    uploadedImage = "";
    document.getElementById("picture-preview").src = defaultImage;
});

// Reset form to its original values
form.addEventListener("reset", function () {
    setTimeout(function () {
        coursesContainer.innerHTML = originalCoursesHTML;

        uploadedImage = "";
        document.getElementById("picture-preview").src = defaultImage;

        addDeleteButtons();

        const outputs = document.getElementById("generation-outputs");

        if (outputs) {
            outputs.remove();
        }
    }, 0);
});

// Collect all current form information
function getFormData() {
    const courses = [];

    document.querySelectorAll(".course-entry").forEach(function (course) {
        const department = course.querySelector('[name="department"]').value.trim();
        const number = course.querySelector('[name="courseNumber"]').value.trim();
        const name = course.querySelector('[name="courseTitle"]').value.trim();
        const reason = course.querySelector('[name="reasonForTaking"]').value.trim();

        if (department || number || name || reason) {
            courses.push({
                department: department,
                number: number,
                name: name,
                reason: reason
            });
        }
    });

    const linkNames = [
        "CLT Website",
        "GitHub.io",
        "GitHub",
        "FreeCodeCamp",
        "Codecademy",
        "LinkedIn"
    ];

    const footerLinks = [];

    for (let i = 1; i <= 6; i++) {
        const url = document.getElementById("link" + i).value.trim();

        if (url) {
            footerLinks.push({
                name: linkNames[i - 1],
                url: url
            });
        }
    }

    return {
        firstName: document.getElementById("firstName").value.trim(),
        middleName: document.getElementById("middleName").value.trim(),
        nickname: document.getElementById("nickname").value.trim(),
        lastName: document.getElementById("lastName").value.trim(),

        acknowledgment: document.getElementById("acknowledgment").value.trim(),
        acknowledgmentDate: document.getElementById("acknowledgmentDate").value.trim(),

        prettyNameDivider: document.getElementById("prettyNameDivider").value.trim(),
        adjectives: document.getElementById("adjectives").value.trim(),
        animal: document.getElementById("animal").value.trim(),

        img: uploadedImage || defaultImage,
        pictureAlt: document.getElementById("pictureAlt").value.trim(),
        caption: document.getElementById("caption").value.trim(),

        personalInfo: {
            personalStatement: document.getElementById("statement").value.trim(),
            personalBackground: document.getElementById("personalBackground").value.trim(),
            professionalBackground: document.getElementById("professionalBackground").value.trim(),
            academicBackground: document.getElementById("academicBackground").value.trim(),
            primaryWorkComputer: document.getElementById("primaryWorkComputer").value.trim(),
            primaryWorkLocation: document.getElementById("primaryWorkLocation").value.trim(),
            alternateComputerLocation: document.getElementById("alternateComputerLocation").value.trim()
        },

        courses: courses,

        quote: document.getElementById("quote").value.trim(),
        quoteAuthor: document.getElementById("quoteAuthor").value.trim(),
        funnyItem: document.getElementById("funnyItem").value.trim(),
        somethingToShare: document.getElementById("somethingToShare").value.trim(),

        footerLinks: footerLinks
    };
}

// Build the introduction page HTML
function buildIntroductionHTML(data) {
    const displayName = data.nickname || data.firstName;

    const personal = data.personalInfo;

    let html = `
<h2>Introduction Form</h2>
<hr>

<p><strong>${escapeHTML(data.acknowledgment)}</strong>
${escapeHTML(data.firstName.charAt(0))}.${escapeHTML(data.lastName.charAt(0))}.
${escapeHTML(data.acknowledgmentDate)}</p>

<h3 style="text-align: center;">
${escapeHTML(displayName)} ${escapeHTML(data.prettyNameDivider)}
${escapeHTML(data.adjectives)} ${escapeHTML(data.animal)}
</h3>

<figure style="text-align: center;">
    <img src="${escapeHTML(data.img)}"
        alt="${escapeHTML(data.pictureAlt)}" width="300">
    <figcaption><em>${escapeHTML(data.caption)}</em></figcaption>
</figure>

<p>${escapeHTML(personal.personalStatement)}</p>

<h3>Personal Background</h3>
<p>${escapeHTML(personal.personalBackground)}</p>

<h3>Professional Background</h3>
<p>${escapeHTML(personal.professionalBackground)}</p>

<h3>Academic Background</h3>
<p>${escapeHTML(personal.academicBackground)}</p>

<h3>Primary Work Computer</h3>
<p>${escapeHTML(personal.primaryWorkComputer)}</p>

<h3>Primary Work Location</h3>
<p>${escapeHTML(personal.primaryWorkLocation)}</p>

<h3>Alternate Computer &amp; Location</h3>
<p>${escapeHTML(personal.alternateComputerLocation)}</p>

<h3>Courses I'm Taking &amp; Why</h3>
<ol>
`;

    data.courses.forEach(function (course) {
        html += `
    <li>
        <strong>${escapeHTML(course.department)} ${escapeHTML(course.number)}
        ${escapeHTML(course.name)}:</strong>
        ${escapeHTML(course.reason)}
    </li>
`;
    });

    html += `</ol>`;

    if (data.quote) {
        html += `
<blockquote>
    “${escapeHTML(data.quote)}”
    <p style="text-align: center;">
        <em>${escapeHTML(data.quoteAuthor)}</em>
    </p>
</blockquote>
`;
    }

    if (data.funnyItem) {
        html += `
<h3>Funny/Interesting Item to Remember Me By</h3>
<p>${escapeHTML(data.funnyItem)}</p>
`;
    }

    if (data.somethingToShare) {
        html += `
<h3>Something I Would Like to Share</h3>
<p>${escapeHTML(data.somethingToShare)}</p>
`;
    }

    html += `<p style="text-align: center;">`;

    html += data.footerLinks.map(function (link) {
        return `<a href="${escapeHTML(link.url)}">${escapeHTML(link.name)}</a>`;
    }).join(" | ");

    html += `</p>`;

    return html;
}

// Generate a complete HTML document
function buildHTMLDocument(data) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Joshua Bartlett's Jolly Bee | ITIS3135 | Introduction Form</title>
    <link rel="stylesheet" href="styles/default.css">
    <link rel="icon" type="image/png" href="images/favicon2.png">
</head>
<body>
    <div data-include="components/header.html"></div>

    <main class="box2">
${buildIntroductionHTML(data)}
    </main>

    <div data-include="components/footer.html"></div>
    <script src="scripts/HTMLInclude.min.js"><\/script>
</body>
</html>`;
}

// Generate JSON
function buildJSON(data) {
    return JSON.stringify(data, null, 4);
}

// Generate XML
function buildXML(data) {
    const personal = data.personalInfo;

    let xml = `<?xml version="1.0" encoding="UTF-8"?>
<introduction>
    <firstName>${escapeXML(data.firstName)}</firstName>
    <middleName>${escapeXML(data.middleName)}</middleName>
    <nickname>${escapeXML(data.nickname)}</nickname>
    <lastName>${escapeXML(data.lastName)}</lastName>

    <acknowledgment>${escapeXML(data.acknowledgment)}</acknowledgment>
    <acknowledgmentDate>${escapeXML(data.acknowledgmentDate)}</acknowledgmentDate>

    <prettyNameDivider>${escapeXML(data.prettyNameDivider)}</prettyNameDivider>
    <adjectives>${escapeXML(data.adjectives)}</adjectives>
    <animal>${escapeXML(data.animal)}</animal>

    <img>${escapeXML(data.img)}</img>
    <pictureAlt>${escapeXML(data.pictureAlt)}</pictureAlt>
    <caption>${escapeXML(data.caption)}</caption>

    <personalInfo>
        <personalStatement>${escapeXML(personal.personalStatement)}</personalStatement>
        <personalBackground>${escapeXML(personal.personalBackground)}</personalBackground>
        <professionalBackground>${escapeXML(personal.professionalBackground)}</professionalBackground>
        <academicBackground>${escapeXML(personal.academicBackground)}</academicBackground>
        <primaryWorkComputer>${escapeXML(personal.primaryWorkComputer)}</primaryWorkComputer>
        <primaryWorkLocation>${escapeXML(personal.primaryWorkLocation)}</primaryWorkLocation>
        <alternateComputerLocation>${escapeXML(personal.alternateComputerLocation)}</alternateComputerLocation>
    </personalInfo>

    <courses>
`;

    data.courses.forEach(function (course) {
        xml += `
        <course>
            <department>${escapeXML(course.department)}</department>
            <number>${escapeXML(course.number)}</number>
            <name>${escapeXML(course.name)}</name>
            <reason>${escapeXML(course.reason)}</reason>
        </course>
`;
    });

    xml += `    </courses>

    <quote>${escapeXML(data.quote)}</quote>
    <quoteAuthor>${escapeXML(data.quoteAuthor)}</quoteAuthor>
    <funnyItem>${escapeXML(data.funnyItem)}</funnyItem>
    <somethingToShare>${escapeXML(data.somethingToShare)}</somethingToShare>

    <footerLinks>
`;

    data.footerLinks.forEach(function (link) {
        xml += `
        <link>
            <name>${escapeXML(link.name)}</name>
            <url>${escapeXML(link.url)}</url>
        </link>
`;
    });

    xml += `    </footerLinks>
</introduction>`;

    return xml;
}

// Display generated code in a text area
function displayOutput(title, outputId, code) {
    let outputContainer = document.getElementById("generation-outputs");

    if (!outputContainer) {
        outputContainer = document.createElement("div");
        outputContainer.id = "generation-outputs";
        mainContent.appendChild(outputContainer);
    }

    let outputSection = document.getElementById(outputId + "-section");

    if (!outputSection) {
        outputSection = document.createElement("section");
        outputSection.id = outputId + "-section";

        const heading = document.createElement("h3");
        heading.textContent = title;

        const textarea = document.createElement("textarea");
        textarea.id = outputId;
        textarea.rows = 20;
        textarea.cols = 80;
        textarea.readOnly = true;
        textarea.style.width = "100%";

        outputSection.appendChild(heading);
        outputSection.appendChild(textarea);

        outputContainer.appendChild(outputSection);
    }

    document.getElementById(outputId).value = code;
}

// Generate HTML button
document.getElementById("generate-html").addEventListener("click", function () {
    const data = getFormData();
    const html = buildHTMLDocument(data);

    displayOutput("Generated HTML", "html-output", html);
});

// Generate JSON button
document.getElementById("generate-json").addEventListener("click", function () {
    const data = getFormData();
    const json = buildJSON(data);

    displayOutput("Generated JSON", "json-output", json);
});

// Generate XML button
document.getElementById("generate-xml").addEventListener("click", function () {
    const data = getFormData();
    const xml = buildXML(data);

    displayOutput("Generated XML", "xml-output", xml);
});

// Submit form and generate introduction
form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const data = getFormData();

    mainContent.innerHTML = buildIntroductionHTML(data);

    mainContent.innerHTML += `
        <p style="text-align: center;">
            <a href="introduction_form.html">Reset Form</a>
        </p>
    `;

    document.title = "Joshua Bartlett's Jolly Bee | ITIS3135 | Introduction Form";
});
