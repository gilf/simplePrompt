(function() {
    const output = document.querySelector('#output');

    const run = async () => {
        const availability = await LanguageModel.availability();
        if (availability === "unavailable") {
            output.textContent = "LanguageModel API is not available on this device/browser.";
            return;
        }

        const tools = [
            {
                name: "getWeatherByLocation",
                description: "Use this tool to get current weather conditions in any city. Pass the city name in the 'location' parameter.",
                inputSchema: {
                    type: "object",
                    properties: {
                        location: {
                            type: "string",
                            description: "The city to check for the weather condition.",
                        },
                    },
                    required: ["location"],
                },
                async execute({ location }) {
                    output.textContent = `Calling getWeatherByLocation for ${location}...`;
                    try {
                        const res = await fetch("http://goweather.xyz/weather/" + location);
                        return JSON.stringify(await res.json());
                    } catch (error) {
                        console.error("Error fetching weather:", error);
                        return "Could not fetch weather data.";
                    }
                },
            }
        ];

        const session = await LanguageModel.create({
            initialPrompts: [
                {
                    role: "system",
                    content: `You are a helpful weather reporter.
                              If a user asks about the weather in a specific location, always use the getWeatherByLocation tool with the 'location' parameter.
                              Do not answer the question directly. Only call the tool.`
                }
            ],
            tools: tools
        });

        const result = await session.prompt("What is the weather in London?");
        console.log(result);

        const toolCallRegex = /(getWeatherByLocation)\(location=['"]([^'"]+)['"]\)/;
        const match = result.match(toolCallRegex);
        console.log(match);

        if (match) {
            const functionName = match[1];
            const argument = match[2];
            output.textContent = `Asking for weather in ${argument}...`;
            const toolToExecute = tools.find(tool => tool.name === functionName);
            if (toolToExecute) {
                output.textContent = await toolToExecute.execute({ location: argument});
            }
        }
    }

    run();
}());
