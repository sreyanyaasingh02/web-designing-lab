
const feedbackForm = document.getElementById("feedbackForm");
const result = document.getElementById("result");

feedbackForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const message = document.getElementById("message").value.trim();

    try {
        const response = await fetch("/feedback", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, message })
        });

        const data = await response.json();

        if (response.ok) {
            result.textContent = data.message;
            feedbackForm.reset();
        } else {
            result.textContent = data.error || "Something went wrong.";
        }
    } catch (error) {
        result.textContent = "Unable to connect to the server.";
    }
});
