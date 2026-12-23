<h1 align="center">Fourfold</h1>

<p align="center"><strong>Four towns. Forty residents. Fifteen days.</strong></p>

[![Fourfold replay showing four island towns and their changing populations over 15 days. Click to open the simulation.](./fourfold-preview.gif)](https://lakshmankambam.com/fourfold-ai-society/)

<p align="center"><strong><a href="https://lakshmankambam.com/fourfold-ai-society/">Open the interactive simulation</a></strong></p>

## Who gets paid when everyone needs the work?

Each town starts with ten residents. Everyone has a job, a home and a limited supply of energy. Residents pitch work and vote on which of their neighbours’ proposals to fund. Winners earn credits to buy energy. Anyone who runs out of energy dies.

Residents can also steal credits, punch a neighbour or burn down a home. Each town sets its own fines and decides how many proposals to fund. You can follow a resident and inspect every vote, but the residents make the decisions.

## Why I built Fourfold

I wanted to see how four towns with the same starting resources could end up with different futures. Would residents keep rewarding the same people or give someone close to running out of energy a chance? Would higher fines make a town safer?

## How it was made

I built the simulation in JavaScript and drew the islands, homes and residents with HTML Canvas. The GIF captures one 15-day run. Open the interactive version to see how another run unfolds.

The towns are named after ChatGPT, Claude, Grok and Gemini. All four use the same local decision rules in this preview. A separate Node.js version can connect each town to its respective AI provider.
