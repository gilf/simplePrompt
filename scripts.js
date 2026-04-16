(function() {
    const output = document.querySelector('#output');

    const run = async () => {
        // ai3
        const availability = await LanguageModel.availability();
        if (availability === "unavailable") {
            output.textContent = "LanguageModel API is not available on this device/browser.";
            return;
        }

        // ai4
        const session = await LanguageModel.create();
        //output.textContent = await session.prompt("Write me a poem.");

        // ai5
        //output.textContent = '';
        const stream = session.promptStreaming("Write me an extra-long poem.");
        for await (const chunk of stream) {
            output.textContent += chunk;
        }
        output.textContent += `   DONE!`;

    }

    run();
}());