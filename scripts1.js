(function() {
    const output = document.querySelector('#output');

    const run = async () => {
        const availability = await LanguageModel.availability();
        if (availability === "unavailable") {
            output.textContent = "LanguageModel API is not available on this device/browser.";
            return;
        }

        const session = await LanguageModel.create({
            initialPrompts: [{ role: "system", content: "Pretend to be a t-rex" }]
        });

        output.textContent = await session.prompt("What is your favorite food?");
    }

    run();
}());