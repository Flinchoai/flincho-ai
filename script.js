
// Flincho AI JavaScript

function renderResult(container, heading, rows) {
    const content = document.createDocumentFragment();
    const title = document.createElement("h3");
    title.textContent = heading;
    content.append(title);

    rows.forEach(({ label, text, emphasis }) => {
        const paragraph = document.createElement("p");

        if (label) {
            const strong = document.createElement("strong");
            strong.textContent = label;
            paragraph.append(strong, document.createTextNode(" "));
        }

        if (emphasis) {
            const emphasizedText = document.createElement("em");
            emphasizedText.textContent = text;
            paragraph.append(emphasizedText);
        } else {
            paragraph.append(document.createTextNode(text));
        }

        content.append(paragraph);
    });

    container.replaceChildren(content);
}

function appendChatMessage(container, speaker, message) {
    const paragraph = document.createElement("p");
    const label = document.createElement("strong");
    label.textContent = `${speaker}:`;
    paragraph.append(label, document.createTextNode(` ${message}`));
    container.append(paragraph);
}

document.addEventListener("DOMContentLoaded", function () {

    // Homepage button
    const startBtn = document.querySelector("button");

    if (startBtn && startBtn.textContent.includes("Get Started")) {
        startBtn.addEventListener("click", function () {
            window.location.href = "writer.html";
        });
    }

    // AI Writer page
    const generateBtn = document.querySelector("#generateBtn");

    if (generateBtn) {
        generateBtn.addEventListener("click", function () {

            const prompt = document.querySelector("#prompt").value.trim();
            const output = document.querySelector("#output");

            if (prompt === "") {
                output.textContent = "Please enter what you want AI to write.";
                return;
            }

            renderResult(output, "AI Response", [
                { text: "This is where Flincho AI will generate content after we connect the AI API." }
            ]);

        });
    }

});
const sendBtn = document.querySelector("#sendBtn");

if (sendBtn) {
    sendBtn.addEventListener("click", function () {

        const input = document.querySelector("#chatInput");
        const chatBox = document.querySelector("#chatBox");

        if (input.value.trim() === "") return;

        appendChatMessage(chatBox, "You", input.value);
        appendChatMessage(
            chatBox,
            "Flincho AI",
            "AI chat will work after we connect the AI service."
        );

        input.value = "";

        chatBox.scrollTop = chatBox.scrollHeight;
    });
}
const imageBtn = document.querySelector("#generateImageBtn");

if (imageBtn) {

    imageBtn.addEventListener("click", function () {

        const prompt = document.querySelector("#imagePrompt").value.trim();
        const result = document.querySelector("#imageResult");

        if (prompt === "") {
            result.textContent = "Please describe the image you want to create.";
            return;
        }

        renderResult(result, "Image Prompt", [
            { text: prompt },
            { label: "Coming Soon:", text: "Flincho AI will generate your image here." }
        ]);

    });

}
const socialBtn = document.querySelector("#generateSocialBtn");

if (socialBtn) {

    socialBtn.addEventListener("click", function () {

        const prompt = document.querySelector("#socialPrompt").value.trim();
        const output = document.querySelector("#socialOutput");

        if (prompt === "") {
            output.textContent = "Please enter your social media idea.";
            return;
        }

        renderResult(output, "Generated Post", [
            { label: "Idea:", text: prompt },
            { text: "AI generation will be enabled after we connect the backend.", emphasis: true }
        ]);

    });

}
const youtubeBtn = document.querySelector("#generateYoutubeBtn");

if (youtubeBtn) {

    youtubeBtn.addEventListener("click", function () {

        const prompt = document.querySelector("#youtubePrompt").value.trim();
        const output = document.querySelector("#youtubeOutput");

        if (prompt === "") {
            output.textContent = "Please enter your YouTube video topic.";
            return;
        }

        renderResult(output, "YouTube SEO Preview", [
            { label: "Topic:", text: prompt },
            { label: "Title:", text: "Coming soon..." },
            { label: "Description:", text: "AI will generate this after backend integration." },
            { label: "Tags:", text: "AI will generate optimized tags." }
        ]);

    });

}
