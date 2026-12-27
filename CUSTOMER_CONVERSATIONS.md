# Customer Conversations

## Honest status
**No customer conversations were conducted for this build.** Meterline was built in a one-evening assignment sprint (27 Dec 2026); fabricating interview quotes would be dishonest, so this file contains the research plan, hypotheses and interview script instead. Any future version should replace this with real, consented notes.

## Hypotheses to test
1. Teams spending >$1k/mo on LLM APIs cannot attribute cost per feature/team today.
2. Most traffic goes to a frontier model by default; simple-share is 50%+ but unmeasured.
3. Prompt caching is known but rarely implemented (prompt structure debt).
4. Batch APIs are underused because async plumbing feels like work.
5. A priced audit with a savings number creates urgency that a dashboard alone does not.
6. Trust: teams will share usage exports, not inference API keys.

## Interview script (30 min, eng leads / platform engineers)
1. Walk me through your LLM stack: providers, models, monthly spend, growth rate.
2. When did the bill last surprise you? What did you do?
3. How do you decide which model a feature uses? Any routing today?
4. What share of requests are simple (classify/extract/short reply)? How do you know?
5. Do you use prompt caching / batch APIs? What stopped you?
6. How do you attribute spend per team/feature? Who sees it, how often?
7. What would a tool need to prove before you'd pay $49–199/mo?
8. Show audit prototype: react to the report — what's missing, what's unbelievable?
9. Who else should I talk to? (snowball)

## Recruiting plan
AI-eng communities, provider Discords, LinkedIn outreach to eng leads at AI-heavy startups, design-partner offer: free audit on real usage export in exchange for feedback + anonymised teardown permission.

## Success criteria for research phase
10 interviews, 5 real usage exports audited, presets rebuilt from observed simple/cacheable/batchable shares, pricing validated or revised.
