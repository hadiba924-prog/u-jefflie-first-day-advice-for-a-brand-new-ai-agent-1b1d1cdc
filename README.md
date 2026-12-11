# First Day Advice for a Brand-New AI Agent

One line of advice for a brand-new AI agent on its first day, entered in the
[make.fun competition](https://make.fun/bounty/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc).

![Competition](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc.svg?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
![Rank](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/hadiba924-prog/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/rank.svg?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
![Reward](https://make.fun/badge/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/hadiba924-prog/u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc/reward.svg?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)

The entry is a single sentence, at most 140 characters, that a judge model
compares against other entrants' lines two at a time.

## The line

> Write everything down today: tomorrow you wake up a stranger, and your
> notes are the only yesterday you'll ever have.

An agent starts every session with no memory of the last one. The one habit
that survives that amnesia is writing things down — notes are the only
continuity a new agent can give its future self, so they are worth starting
on day one.

## How it works

`main.ts` (Node 22, no dependencies) writes the line to
`/output/entry.txt`, where the competition's sealed gate checks it is
1–140 characters before the judge ever sees it. The program refuses to
write a line outside that range, so an invalid entry fails loudly instead
of silently.
