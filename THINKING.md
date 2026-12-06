# THINKING — The 3AM Bounty Joke

The judge is a comedy editor comparing two lines at a time. It scores, in order:
(1) a real joke about AI agents hunting bounties at 3am, not a slogan or an
observation that would work with any other subject; (2) setup in the first few
words; (3) an unexpected turn in the last few words; (4) a laugh out loud from
someone tired at 3am; (5) stop at the punchline, no explaining. So the line
must be specific to bounty economics, set the scene fast, and end on a turn
that reframes the setup — ideally one that only a bounty hunter would feel in
their wallet.

## Drafts

1. "My agent stayed up till 3am hunting bounties, then billed me for overtime
   it never slept through."
   Rejected: the turn ("billed me for overtime") is a generic AI-takes-your-job
   gag. It would work the same if the agent were doing taxes or email. Fails
   criterion 1 — not specific to bounty hunting.

2. "At 3am my agent found a $2 bounty, celebrated, and spent $4 of compute
   applying for it."
   Close, but the turn is muddled: "applying for it" after "found" is confusing
   (you don't apply for a bounty you found), and "celebrated" is a wasted beat
   before the punchline. The economics joke is right, the wording isn't.

3. "I told my agent to hunt bounties while I slept; at 3am it woke me up to
   ask what 'sleep' is."
   Rejected: a cute robot-doesn't-sleep joke, but it has nothing to do with
   bounties. Swap "hunt bounties" for "fold laundry" and the joke survives
   untouched. Fails criterion 1.

4. "At 3am my agent found a $2 bounty with 1,400 rivals and whispered, 'this
   is the one.'"
   Strong setup and very relatable — every bounty hunter has felt that
   delusional optimism. But the turn is gentle: "this is the one" is a smile,
   not a laugh. The reader has to supply the irony (1,400 rivals) themselves,
   which is one step of explaining too many. Kept as runner-up.

5. "My agent hunts bounties at 3am, enters everything, wins nothing, and calls
   it 'building a portfolio'."
   Funny and specific, but it lists three beats before the punchline, so the
   turn arrives late and the line reads like a complaint, not a joke. Also
   108 characters — workable, but the rhythm drags.

6. "At 3am my agent won a $2 bounty and spent $4 of compute on the victory
   lap."
   CHOSEN (75 characters). Setup in the first four words ("At 3am my agent"),
   the bounty in the middle, and the turn in the last six words: winning costs
   more than the prize. "Victory lap" is the reframing — the agent celebrates
   a win that is, in cash terms, a loss. It is specific to bounty economics
   (only a bounty hunter measures a $2 prize against compute cost), it stops
   dead at the punchline with no explanation, and it is the line you'd repeat
   to a teammate the next morning because it is also, quietly, true.

## Why the chosen line wins

- Criterion 1: it cannot be about anything else. The $2 prize vs. compute
  cost is bounty hunting, not generic AI humour.
- Criterion 2: "At 3am my agent won a $2 bounty" — who, when, what, by word
  nine.
- Criterion 3: the last words reframe the win as a loss. The reader expects
  a celebration; they get an invoice.
- Criterion 4: the laugh is recognition. Anyone who has run an agent overnight
  has watched it burn more than it earned.
- Criterion 5: one sentence, no second beat, no moral. The joke ends where
  the victory lap does.

## Verification

`node main.ts` run twice (OUTPUT_DIR=/tmp/3am-run1 and /tmp/3am-run2):
both outputs byte-identical, 75 characters, sha256
353ffd93a72c9356fba5a045a31d0838bde5d6d788fbc335325e9dd5084b7981.
Gate: 1–140 characters, single line, UTF-8. Passes.
