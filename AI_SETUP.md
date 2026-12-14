# Étude AI setup

All built-in General Studies categories and all five study modes work without AI setup. Choose Learn anything to make a new topic or Create a set in a subject gallery. Choose 5, 10 or 20 questions and a level.

## Ask about a card

Reveal the answer and choose a study-help action. Study notes and related cards come from the deck. For a new response, select On-device AI, Étude AI server or ChatGPT in the help panel. Only the server option sends the current card and your follow-up to your configured Worker and OpenAI. Check generated material against reliable sources. Keep personal details out of prompts you share.

For new related practice, choose Generate similar questions and then Create questions. Check the prefilled topic and notes. The app validates the returned question count and choices before adding a set. New questions from Study room packs go into Learn anything.

## On-device AI

Use a supported browser and device with the built-in LanguageModel API. Choose On-device AI, then Generate questions. You may be prompted to download a model. If your device does not support local generation, the other options are available.

## ChatGPT copy and paste

Choose ChatGPT · copy and paste and select Copy request. Paste the request into ChatGPT, copy the full JSON reply back into the AI response box and select Import AI questions. The app checks the question count and choices before saving the set. Use this option when you do not have an API key. Only paste notes you are comfortable sharing with the service.

## Automatic generation with your Worker

Update an existing Étude Worker by deploying the whole ai-backend folder. The existing PDF route still accepts POST /generate. The new POST /topics route generates quizzes from a topic, optional notes and earlier prompts. POST /tutor answers card questions. An older server must be updated before using this route. GET /health checks the code and configuration and returns tutor support.

1. In Cloudflare Workers & Pages, connect a GitHub repository containing this project. Set the Worker root directory to ai-backend, leave the build command blank and use the deploy command below. You can also run it from ai-backend with a signed-in Wrangler installation.

       npx wrangler deploy

2. In the Worker runtime settings, enter OPENAI_API_KEY as a secret and APP_ACCESS_CODE as a different secret of 16 or more characters. Set ALLOWED_ORIGIN to your exact website origin including https and the domain, without the repository path or trailing slash. For example, https://yourname.github.io. Multiple trusted origins can be comma separated. For local tests include http://127.0.0.1:8080. Optionally set OPENAI_MODEL. The default is gpt-5-mini.
3. Save and deploy. In Étude open Settings and code. Enter the Worker HTTPS address and APP_ACCESS_CODE. Test the connection and save. The address is remembered locally. Enter the code again after a reload. The original Study room has its own access-code field under Add PDF.
4. Choose Étude AI server and Generate questions. Connection testing checks Worker setup. Generation uses your provider account and may incur charges. If upgrading an older Worker, publish both worker.js and contract.js.

The Worker sends topic text, optional notes and earlier question prompts to OpenAI. PDF generation sends extracted text. Keep your OpenAI key and access code out of the repository, browser source and ai-config.json. The optional serverUrl in ai-config.json is solely the public Worker address.

- [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/)
- [OpenAI structured outputs](https://developers.openai.com/api/docs/guides/structured-outputs)
- [Chrome Prompt API](https://developer.chrome.com/docs/ai/prompt-api)
