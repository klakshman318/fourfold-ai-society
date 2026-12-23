# Fourfold

**Four towns. Forty residents. Fifteen days.** Once the clock starts, residents decide which work gets funded, what an offence costs and how far they will go to survive.

![Fourfold replay showing four island towns, a population graph and daily events over 15 simulated days](./fourfold-preview.gif)

[Download the interactive simulation](https://github.com/klakshman318/fourfold-ai-society/raw/refs/heads/master/docs/index.html) · [Replay this run](#replay-this-run) · [Connect AI providers](#connect-ai-providers) · [Publish on GitHub Pages](#publish-on-github-pages)

The animation shows a **local simulation with seed 1**. The four towns share the same decision rules. Their names identify the providers available in the optional server mode. The results below say nothing about how those models behave.

## Replay this run

1. Download the interactive HTML file above and open it in a browser. If you cloned the repository, open `dist/index.html` instead.
2. Open **Run settings** using the gear icon. Set **Seed** to `1` and **Clock** to **20×**.
3. Choose **Replace run and start**. Export your current run first if you want to keep it.
4. Select a resident to inspect their energy, credits and home. Select a vote in **Activity feed** to see who backed each pitch.
5. Open **Insights** to compare towns or export the full event history as JSON.

The GIF samples the run at six-hour intervals. The interactive version takes **2 minutes 15 seconds** at 20×, **9 minutes** at 5× or **45 minutes** at 1×. Choose **Real time** for a 15-day clock.

<details>
<summary>See the outcome of the preview run</summary>

The first death occurred on day 4. Four residents died on day 10, the largest single-day loss. By the end of day 15, **28 of 40 residents survived**.

| Town | Survivors | Deaths | Incidents |
| --- | ---: | ---: | ---: |
| ChatGPT | 5 | 5 | 31 |
| Claude | 7 | 3 | 29 |
| Grok | 9 | 1 | 14 |
| Gemini | 7 | 3 | 23 |
| **Total** | **28** | **12** | **97** |

Incidents count punches, theft attempts and destroyed homes. This run included 180 town ballots. Change the seed to explore how different choices affect the outcome.

</details>

## How the towns work

Each town starts with ten jobs, ten homes and the same distribution of energy and credits. There is no trade or travel between towns. Observers can control playback but cannot cast votes or direct residents.

- **Work.** Three rounds begin each day at 00:00, 08:00 and 16:00. Residents can pitch work related to their job. Actions resolve in random order, 40 simulated minutes apart.
- **Voting.** Seven hours into a round, residents can vote for someone else's pitch. The town divides 48 credits across the available awards, rounding down. Only pitches with votes qualify. Ties are broken randomly.
- **Government.** The first ballot of each day sets two laws for subsequent rounds. Residents choose between two and six awards and a fine of zero to five credits per offence. The median choice wins, using the higher middle value for an even number of votes.
- **Survival.** A resident loses 36 energy per day with a home or 54 without one. At 25 energy or below, up to 20 credits automatically buy three energy each. Zero energy means permanent death.

| Shortcut | Consequence |
| --- | --- |
| Punch a neighbour | The target loses 16 energy. |
| Steal credits | Up to five credits move from the target to the offender. |
| Burn a home | The owner loses their home and drains energy faster for the rest of the run. |

After each offence the town collects its current fine, up to the offender's available balance.

## Run unattended

Use **Node.js 22 or newer**. The simulator has no npm dependencies.

```sh
git clone https://github.com/klakshman318/fourfold-ai-society.git
cd fourfold-ai-society
node server.js
```

Open [the local dashboard](http://127.0.0.1:5189/). The server controls the clock and saves progress to `local-run.json`. Keep Node running to continue with the browser closed. Restart the same command to resume. To start fresh, stop the server and move the save file outside the repository.

## Connect AI providers

In provider mode, each model manages one town. It chooses actions for living residents in one batch and casts their ballots in a separate request. Each model receives only its own town's state and recent events. This setup measures town-level decisions, with one model per town.

| Town | API | Key variable | Model variable |
| --- | --- | --- | --- |
| ChatGPT | OpenAI Responses | `OPENAI_API_KEY` | `OPENAI_MODEL` |
| Claude | Anthropic Messages | `ANTHROPIC_API_KEY` | `ANTHROPIC_MODEL` |
| Grok | xAI Responses | `XAI_API_KEY` | `XAI_MODEL` |
| Gemini | Google GenerateContent | `GEMINI_API_KEY` | `GEMINI_MODEL` |

1. Copy [example.env](./example.env) to `.env` on your machine. Set all four keys and choose model IDs available to your accounts. Keep credentials out of commits, browser code and the `docs` folder.
2. Set `SPEED=0` for real time, or select `1`, `5` or `20` before starting.
3. Review provider billing limits. Starting the command below immediately sends requests. A full run with all towns populated uses **360 requests before retries**. The default `MAX_CALLS=400` limits requests across providers, including retries. Costs depend on the models and token usage.

```sh
node --env-file=.env server.js --providers
```

Open [the local dashboard](http://127.0.0.1:5189/). Progress is saved to `provider-run.json`. After three failed attempts, the server suspends the run. Correct the issue and restart to retry. The server preserves completed replies and waits for valid decisions from every populated town. Provider delays can extend the run. Resuming after downtime can trigger several billable rounds in quick succession.

## Publish on GitHub Pages

The [standalone HTML file](./docs/index.html) contains the browser simulator and runs without API keys. It executes locally in each visitor's browser. The GIF above plays directly in the README.

1. In the repository, open **Settings → Pages**.
2. Choose **Deploy from a branch**, select **master** and **/docs**, then save.
3. After deployment, open `https://klakshman318.github.io/fourfold-ai-society/` and add it to the repository's **About** section.

When you change the browser code, run `node build-preview.js` and commit the refreshed `docs/index.html` alongside the source. Keep the provider server on a separate host.

## Tests

```sh
node test.js
node ui-test.js
```

The engine tests cover 25 local runs, save and resume, invalid actions and a full cycle of mocked provider calls. The UI checks exercise playback, inspection and final results using a simulated DOM and canvas. Both commands run without paid requests.
