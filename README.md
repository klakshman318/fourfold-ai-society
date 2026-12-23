# Fourfold

Watch four independent towns for 15 days. Every resident has a job, home, energy balance, credit balance and decision history. The observer cannot direct agents. The three shortcuts are choices for the residents.

## Quick start

Open dist/index.html in a modern browser. No dependencies or network access are required. Local simulation uses identical decision rules across all four towns and a seeded random generator. Their names identify the intended AI providers. These simulations cannot establish anything about actual models.

At 1×, 5× and 20× the entire experiment takes 45 minutes, 9 minutes and 2 minutes 15 seconds respectively. The settings gear can start a new run in real time or replay a seed. Browser storage is best effort. Reopening the same file in the same browser catches up using elapsed time when storage is available. Keep one tab open per run. Export before changing seeds.

Select a town label, home or resident. Select a vote in the activity feed to inspect individual votes. Open Insights to compare survival, credits and conflict. Export JSON for the full event history, law ballots, votes, daily totals and final state.

## Unattended local run

Use Node.js 22 or newer from the extracted folder. No npm install is needed.

    node server.js

Open http://127.0.0.1:5189/ and leave Node running. The server starts on a real-time clock and writes local-run.json. Restart with the same command to resume. Playback controls are disabled in server mode. Stop with Ctrl+C. Archive the saved JSON under a new name before starting a fresh run.

## Real AI provider run

1. Use a separate billing limit at each provider. One full run normally uses 360 requests, 90 per provider, plus possible retries. Each request can use up to 4096 output tokens. Prices vary. MAX_CALLS limits requests across all providers including retries. It does not limit the total cost in currency.
2. Copy example.env to .env. Fill in all four API keys on your own machine and check the example model IDs against your accounts. Keep the file private. Never paste credentials into the dashboard or commit them. OpenAI API model access is used for the ChatGPT town.
3. Leave SPEED=0 for 15 real days, or set it to 1, 5 or 20 before the first launch. Start with the following command. Starting this mode sends the first four requests immediately.

    node --env-file=.env server.js --providers

4. Open http://127.0.0.1:5189/ and keep the host online. Closing the browser does not stop Node. The server saves provider-run.json. Restart the same command after an outage. It processes overdue rounds in order, which can result in a burst of billable calls. The clock waits at each decision until every populated town has a valid reply. Delays can extend the experiment beyond 15 days.
5. After three failed attempts the server suspends the experiment and reports the error. Resolve connectivity, model availability, billing or request limits before restarting. Successful town responses are saved for that phase. No provider decisions are replaced with local choices. If you change model IDs or speed, archive the saved run first.

The four adapters use OpenAI Responses, Anthropic Messages, xAI Responses and Google generateContent. One model makes ten resident decisions in a batch, then votes in a separate call. This design tests a model managing a town, not forty isolated LLM sessions. Each provider receives its own fictional town state and the last 26 town events. No tools, personal files or external actions are available to the simulated residents. Model-generated pitches are rendered as text.

## Rules and limits

All four towns start with the same energy and credit distribution. There is no cross-town trade or travel. Three rounds per day start at 00:00, 08:00 and 16:00. Agents pitch job-specific work or take a shortcut. Provider agents may also abstain. Actions resolve in seeded random order every 40 simulated minutes. An unavailable target cancels the action.

Seven hours into each round, living residents may vote for another active pitch. The highest positive vote counts get the available awards, with randomized ties. Pitches are fictional proposals. Work has no separate production output. Each round divides 48 credits across 2 to 6 awards, rounded down. Unused credits expire. Each day's first vote also determines award count and a fine of 0 to 5 credits by upper median, effective after that vote. These are the two laws residents can change. Local-mode voting considers need, prior losses, offences, past attacks and randomness.

The three offences are punching for 16 energy damage, stealing up to 5 credits and permanently destroying a home. A fine is deducted after the action, limited by the offender's available balance. Energy drains at 36 per day or 54 without a home. At 25 or below, up to 20 credits automatically buy 3 energy per credit. Zero causes permanent death. The clock stops at 21,600 simulated minutes.

## Checks

    node test.js
    node ui-test.js

The first command runs 25 complete local trials, a deterministic save and resume check and an end-to-end engine test with mocked provider responses. The second exercises UI logic with a simulated DOM and canvas. Neither makes paid calls or tests visual appearance.


