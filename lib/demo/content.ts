// ============================================================
// DEMO CONTENT — fictional stories used for the live preview.
//
// Used in two places:
//   1. lib/demo/index.ts  → served automatically when Supabase env vars are
//      missing (or NEXT_PUBLIC_DEMO_MODE=true), so the theme previews instantly.
//   2. scripts/generate-seed.mts → generates supabase/seed.sql so buyers can
//      load the same content into a real database.
//
// All people, organisations and events below are fictional.
// This file intentionally has no imports so Node can run it directly.
// ============================================================

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80`;

// Contact + social details: XOFA Technology (theme author).
export const demoSettings = {
  site_name: 'The Wire Desk',
  tagline: 'Reporting, without the noise.',
  contact_email: 'hello@xofa-technology.com',
  contact_phone: '+234 (0) 704 997 8001',
  contact_address: 'Abuja Innovation Hub, Wuse, Abuja, Nigeria',
  social_twitter: 'https://twitter.com/xofatech',
  social_facebook: null as string | null,
  social_instagram: 'https://instagram.com/xofatech',
  social_youtube: null as string | null,
  footer_text: 'All rights reserved. Demo stories and people are fictional.',
};

export const demoCategories = [
  { slug: 'world', name: 'World', description: 'Dispatches from every corner of the globe.' },
  { slug: 'politics', name: 'Politics', description: 'Power, policy and the people who shape both.' },
  { slug: 'business', name: 'Business', description: 'Markets, companies and the economy behind the headlines.' },
  { slug: 'technology', name: 'Technology', description: 'The tools, platforms and ideas rewiring daily life.' },
  { slug: 'science', name: 'Science', description: 'Discoveries from the lab, the field and deep space.' },
  { slug: 'sports', name: 'Sports', description: 'Results, rivalries and the stories behind the scoreline.' },
  { slug: 'culture', name: 'Culture', description: 'Film, music, books and the arts.' },
];

export const demoTags = [
  { slug: 'ai', name: 'AI' },
  { slug: 'climate', name: 'Climate' },
  { slug: 'elections', name: 'Elections' },
  { slug: 'markets', name: 'Markets' },
  { slug: 'space', name: 'Space' },
  { slug: 'energy', name: 'Energy' },
  { slug: 'football', name: 'Football' },
  { slug: 'startups', name: 'Startups' },
  { slug: 'health', name: 'Health' },
  { slug: 'cities', name: 'Cities' },
  { slug: 'film', name: 'Film' },
  { slug: 'music', name: 'Music' },
];

export const demoAuthors = [
  { id: '00000000-0000-4000-a000-000000000001', full_name: 'Amara Okafor' },
  { id: '00000000-0000-4000-a000-000000000002', full_name: 'Daniel Reyes' },
  { id: '00000000-0000-4000-a000-000000000003', full_name: 'Lena Fischer' },
  { id: '00000000-0000-4000-a000-000000000004', full_name: 'Kwame Mensah' },
];

export interface DemoPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  image: string;
  hoursAgo: number;
  views: number;
  featured?: boolean;
  breaking?: boolean;
  youtube?: string;
  audio?: string;
  author: number; // index into demoAuthors
  content: string;
}

export const demoPosts: DemoPost[] = [
  {
    slug: 'global-summit-reaches-landmark-deal-on-ocean-protection',
    title: 'Global summit reaches landmark deal on ocean protection',
    excerpt: 'After eleven days of talks, delegates from 140 nations agree to shield nearly a third of the high seas by 2035.',
    category: 'world',
    tags: ['climate'],
    image: img('photo-1470071459604-3b5ec3a7fe05'),
    hoursAgo: 2,
    views: 18420,
    featured: true,
    breaking: true,
    author: 0,
    content: `Delegates from 140 nations emerged from an all-night session on Friday with an agreement that negotiators are already calling the most significant step for ocean conservation in a generation.

The accord commits signatories to place **30 percent of international waters** under some form of protection by 2035, establishes a shared fund for monitoring illegal fishing, and creates a scientific body to review new deep-sea mining applications.

## What the deal includes

- A network of marine protected areas covering migratory routes for whales, turtles and tuna
- Satellite tracking requirements for industrial fishing fleets above 24 metres
- A review process before any new seabed mining licence can be granted
- A financing mechanism, initially worth $4.2 billion, to help coastal states enforce the rules

> "We came here with fourteen drafts and no common language. We are leaving with a map," said conference chair Ingrid Solvang, to applause from the floor.

## The sticking points

Talks nearly collapsed on Wednesday when a bloc of fishing nations objected to enforcement clauses they argued would fall hardest on smaller fleets. A compromise phasing in tracking requirements over five years broke the deadlock.

Environmental groups welcomed the agreement but warned that ratification would be the real test. The treaty needs approval from at least 60 national parliaments before it takes effect.

"Signatures are a promise," said marine biologist Dr. Tomas Ilunga. "Patrol boats are a policy. We'll know which one we got in about three years."`,
  },
  {
    slug: 'central-bank-holds-rates-signals-cuts-next-year',
    title: 'Central bank holds rates steady, signals cuts could come next year',
    excerpt: 'Policymakers cite cooling inflation but say they need "a few more months of good data" before easing.',
    category: 'business',
    tags: ['markets'],
    image: img('photo-1611974789855-9c2a0a7236a3'),
    hoursAgo: 4,
    views: 12890,
    featured: true,
    breaking: true,
    author: 1,
    content: `The central bank left its benchmark interest rate unchanged on Thursday for the fourth consecutive meeting, but its updated projections pointed to as many as three cuts over the coming year.

Markets rallied on the news. The main stock index closed up 1.8 percent, its best single-day gain since spring, while government bond yields fell sharply.

## Inflation is cooling — slowly

Headline inflation has fallen to 2.9 percent from a peak above 7 percent, driven by lower energy and goods prices. Services inflation, however, remains stubborn, and wage growth is still running ahead of what policymakers consider sustainable.

> "We are encouraged, not convinced," the bank's governor told reporters. "We need a few more months of good data before we can say the job is done."

## What it means for borrowers

| Product | Current average rate | Change since last year |
|---|---|---|
| 2-year fixed mortgage | 4.82% | −0.61 pts |
| 5-year fixed mortgage | 4.47% | −0.55 pts |
| Personal loan | 7.90% | −0.20 pts |

Analysts expect lenders to keep trimming fixed-rate products in anticipation of cuts, even before the bank moves.

"The market has done some of the bank's work for it," said economist Priya Natarajan. "Anyone shopping for a mortgage this winter is already seeing the benefit."`,
  },
  {
    slug: 'inside-the-race-to-build-ai-that-can-explain-itself',
    title: 'Inside the race to build AI that can explain itself',
    excerpt: 'Regulators want answers about how algorithms make decisions. A new generation of labs thinks it can provide them.',
    category: 'technology',
    tags: ['ai', 'startups'],
    image: img('photo-1677442136019-21780ecad995'),
    hoursAgo: 7,
    views: 24310,
    featured: true,
    author: 2,
    content: `When a loan application is rejected or a medical scan is flagged, the person on the other end increasingly wants to know one thing: *why?*

For most of the last decade, the honest answer from the AI industry has been some version of "it's complicated." That is starting to change.

## A new kind of lab

A cluster of research groups — some inside large companies, others funded as independent startups — is focused on what the field calls *interpretability*: tracing a model's output back through its internal workings to the features that drove it.

"We're basically doing neuroscience on software," said Mira Castellanos, co-founder of the interpretability startup Lumen Labs, which closed a $90 million funding round this month. "The difference is we can open the skull as often as we like."

## Why now

Three forces are pushing the work forward:

1. **Regulation.** New rules in several markets require companies to explain automated decisions that significantly affect people.
2. **Liability.** Insurers are starting to ask for evidence that high-stakes models behave predictably.
3. **Trust.** Enterprise buyers say explainability is now a top-three purchasing criterion.

## The limits

Not everyone is convinced. Critics argue that current techniques explain small, well-behaved models far better than the large systems actually deployed.

"An explanation that only works on toy problems is a demo, not a safeguard," said policy researcher Owen Hartley.

Castellanos doesn't disagree. "Five years ago we couldn't explain anything. Today we can explain some things. That's how every science starts."`,
  },
  {
    slug: 'parliament-passes-sweeping-housing-reform-bill',
    title: 'Parliament passes sweeping housing reform after marathon debate',
    excerpt: 'The bill overhauls planning rules and caps rent increases, but critics say it does little to boost supply quickly.',
    category: 'politics',
    tags: ['cities', 'elections'],
    image: img('photo-1541872703-74c5e44368f9'),
    hoursAgo: 9,
    views: 9870,
    featured: true,
    breaking: true,
    author: 3,
    content: `Lawmakers approved the government's flagship housing bill late Tuesday by a margin of 312 to 271, ending a fourteen-hour debate that stretched past midnight.

The legislation is the most significant change to planning law in two decades. It fast-tracks approvals for developments near transit lines, limits annual rent increases to inflation plus two percent, and gives local councils new powers to buy vacant land.

## Supporters: "A generational fix"

The housing minister called the vote "the moment we stopped admiring the problem."

> "For twenty years every government has said housing is a crisis. This one decided to act like it," she said in closing remarks.

## Critics: "Slow by design"

Opposition members argued that the bill's supply measures would take years to show results, while rent caps could discourage new rental construction in the short term.

"You cannot regulate your way to more homes," said the opposition's housing spokesperson. "You have to build them."

## What happens next

- The bill now goes to the upper chamber, where amendments are expected
- Rent provisions would take effect six months after royal assent
- Transit-corridor planning rules would apply to applications filed from next spring

Polling suggests the reforms are popular with renters and younger voters — a group both major parties will be courting ahead of next year's general election.`,
  },
  {
    slug: 'deep-space-telescope-captures-earliest-galaxy-yet',
    title: 'Deep-space telescope captures what may be the earliest galaxy yet seen',
    excerpt: 'Light from the faint smudge left its source just 290 million years after the Big Bang, astronomers say.',
    category: 'science',
    tags: ['space'],
    image: img('photo-1446776811953-b23d57bd21aa'),
    hoursAgo: 13,
    views: 31200,
    featured: true,
    author: 2,
    content: `Astronomers have identified a faint, reddish smudge of light that may be the most distant galaxy ever observed — a structure that formed when the universe was roughly 2 percent of its current age.

The object, catalogued as **WD-z14-1**, was spotted in deep-field images and confirmed through spectroscopy that measured how much its light had been stretched by the expansion of the universe.

## Why it matters

Current models suggest the first galaxies should have been small and dim. WD-z14-1 appears surprisingly bright, suggesting stars formed faster in the early universe than many simulations predict.

> "Every time we look further back, the universe seems to have been in more of a hurry than we expected," said lead author Dr. Hana Sato.

## How it was found

1. Wide survey images flagged thousands of candidate objects by colour
2. A machine-learning filter ranked candidates most likely to be extremely distant
3. Follow-up spectroscopy confirmed the redshift of the top candidate

The team plans further observations to determine the galaxy's mass and chemical composition, which could reveal whether it contains traces of the very first generation of stars.

The findings have been submitted for peer review.`,
  },
  {
    slug: 'underdogs-stun-champions-in-cup-semi-final',
    title: 'Underdogs stun champions with stoppage-time winner in cup semi-final',
    excerpt: 'A 94th-minute header sends the second-tier side to their first final in 41 years.',
    category: 'sports',
    tags: ['football'],
    image: img('photo-1574629810360-7efbbe195018'),
    hoursAgo: 15,
    views: 22750,
    breaking: true,
    author: 3,
    content: `It took ninety-four minutes, two disallowed goals and one of the loudest stadiums anyone could remember — but Harbour City are going to the final.

Centre-back Joel Adeyemi rose highest at a corner deep in stoppage time to head past the reigning champions' goalkeeper, sealing a 2–1 win that sent 38,000 home fans onto the pitch.

## How it unfolded

- **12'** — Champions take the lead through a deflected long-range strike
- **51'** — Harbour City equalise after a sweeping counter-attack
- **78'** — A second Harbour City goal is ruled out for offside after a lengthy video review
- **90+4'** — Adeyemi's header wins it

> "I don't even remember jumping," Adeyemi said afterwards. "I just remember the noise."

The win is the club's first appearance in a final since 1985. They will face the winner of Sunday's second semi-final next month.

Harbour City's manager, who took over the club when it was fighting relegation three seasons ago, was close to tears in his post-match interview. "This is for every fan who stayed when it was hard," he said.`,
  },
  {
    slug: 'wind-power-overtakes-gas-for-first-time',
    title: 'Wind power overtakes gas as the grid\'s biggest source for the first time',
    excerpt: 'A blustery quarter and new offshore capacity pushed wind past fossil generation across the national grid.',
    category: 'science',
    tags: ['energy', 'climate'],
    image: img('photo-1497435334941-8c899ee9e8e9'),
    hoursAgo: 20,
    views: 8740,
    author: 0,
    content: `Wind turbines generated more of the country's electricity than gas-fired power stations over the last three months, the first time that has happened across a full quarter, according to figures released by the grid operator.

Wind supplied **34.2 percent** of electricity, compared with 31.6 percent from gas. Solar, nuclear, hydro and imports made up the rest.

## Behind the numbers

Analysts point to three factors: an unusually windy autumn, the completion of two large offshore farms, and lower overall demand due to mild temperatures.

"Weather gave it a push, but the capacity is real," said energy analyst Sofia Brandt. "These turbines aren't going anywhere."

## The challenge ahead

Grid managers warn that the system still relies on gas during calm, cold spells, and that battery and long-duration storage need to grow quickly.

- Battery storage capacity has tripled in two years
- Three interconnectors to neighbouring grids are under construction
- A pilot hydrogen storage site is expected online in 2028

> "The question is no longer whether renewables can lead. It's how we keep the lights on when the wind drops," said the grid operator's chief engineer.`,
  },
  {
    slug: 'the-quiet-comeback-of-the-neighbourhood-cinema',
    title: 'The quiet comeback of the neighbourhood cinema',
    excerpt: 'Independent screens are selling out again, thanks to cheap tickets, good coffee and a very particular kind of nostalgia.',
    category: 'culture',
    tags: ['film', 'cities'],
    image: img('photo-1489599849927-2ee91cede3ba'),
    hoursAgo: 26,
    views: 6420,
    youtube: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    author: 1,
    content: `On a wet Tuesday evening, the 90-seat Lantern Picturehouse is full. The film is forty years old. The audience is mostly under thirty.

Across the country, small independent cinemas are reporting their strongest attendance since before the pandemic, even as large multiplex chains continue to close screens.

## What's driving it

Owners point to a mix of factors:

- **Price.** Many independents have cut midweek tickets to the cost of a streaming subscription.
- **Programming.** Repertory screenings, director retrospectives and themed double bills.
- **Community.** Bars, cafés and Q&A nights that turn a film into an evening out.

> "People don't come here for the film alone. They come because they want to watch it *with* someone," said Lantern owner Ruth Achterberg.

## A trailer from the programme

Below, the restored short the Lantern opened its winter season with — a nod to the open-source animation community that has kept its late-night shorts slot running for a decade.

The return isn't universal. Rising rents have forced some venues to close, and several owners say volunteer staff are the only reason they stay open.

But for now, the lights are going down in more small rooms than anyone predicted.`,
  },
  {
    slug: 'startup-funding-rebounds-led-by-climate-tech',
    title: 'Startup funding rebounds, led by a surge in climate tech',
    excerpt: 'Venture investment rose 22 percent year on year, with battery, grid and carbon-removal companies attracting the biggest rounds.',
    category: 'business',
    tags: ['startups', 'climate', 'markets'],
    image: img('photo-1559526324-4b87b5e36e44'),
    hoursAgo: 31,
    views: 7310,
    author: 1,
    content: `After two lean years, venture capital is flowing again — and climate technology is getting the biggest share.

Total startup investment rose 22 percent compared with the same period last year, according to a new industry report. Climate-focused companies raised nearly a quarter of all funds, ahead of artificial intelligence for the first time in three years.

## Where the money went

1. **Grid and storage** — batteries, software for balancing supply and demand
2. **Industrial decarbonisation** — cleaner steel, cement and chemicals
3. **Carbon removal** — direct air capture and enhanced weathering

> "Investors have realised these aren't charity bets. They're infrastructure bets," said fund manager Nadia Farouk.

## Caution remains

Early-stage founders say it is still harder to raise a first round than it was in 2021, and investors are demanding clearer paths to revenue.

"The money is back," one founder said. "The patience isn't."`,
  },
  {
    slug: 'city-launches-free-night-buses-to-revive-high-street',
    title: 'City launches free night buses in bid to revive its high street',
    excerpt: 'A twelve-month trial will run free services until 3am on weekends, funded by local businesses.',
    category: 'politics',
    tags: ['cities'],
    image: img('photo-1486406146926-c627a92ad1ab'),
    hoursAgo: 38,
    views: 4150,
    author: 3,
    content: `Late-night buses will run free of charge every Friday and Saturday from next month under a pilot scheme designed to bring people back into the city centre after dark.

The twelve-month trial is jointly funded by the city council and a coalition of more than 200 bars, restaurants and venues.

## The thinking

Footfall in the city centre after 9pm is still around 20 percent below pre-pandemic levels. Business owners say transport — and the cost of getting home — is the single biggest barrier.

> "If it costs more to get home than it did to have dinner, people stay in," said hospitality association chair Marcus Bell.

## How it will work

- Six routes linking the centre with outer neighbourhoods
- Buses every 15 minutes until 3am
- Staff on board and CCTV on every vehicle

The council will publish monthly ridership and spending data, and says it will consider a permanent scheme if footfall improves by at least 10 percent.`,
  },
  {
    slug: 'new-blood-test-could-detect-cancers-years-earlier',
    title: 'New blood test could detect several cancers years earlier, trial finds',
    excerpt: 'The test correctly identified 7 in 10 early-stage cancers in a study of 25,000 adults.',
    category: 'science',
    tags: ['health'],
    image: img('photo-1576086213369-97a306d36557'),
    hoursAgo: 46,
    views: 15680,
    author: 2,
    content: `A single blood test that screens for multiple types of cancer has shown promising results in one of the largest trials of its kind, researchers report.

The test looks for fragments of tumour DNA circulating in the bloodstream. In a study of 25,000 adults with no symptoms, it correctly flagged **71 percent** of cancers that were later confirmed, many at an early stage when treatment is more effective.

## Promising, but not perfect

The test produced false positives in just under 1 percent of participants, meaning some people underwent follow-up scans for cancers they did not have.

> "This won't replace existing screening. It could add a layer that catches what we currently miss," said trial lead Prof. Elena Marsh.

## Next steps

- A larger trial involving 140,000 participants begins next year
- Researchers will study whether earlier detection actually improves survival
- Cost-effectiveness analysis is under way

Health officials cautioned that the test is not yet available outside clinical trials.`,
  },
  {
    slug: 'record-crowds-as-marathon-goes-carbon-neutral',
    title: 'Record crowds as city marathon goes carbon neutral',
    excerpt: 'More than 52,000 runners took part in an event that replaced plastic bottles with refill stations and medals with planted trees.',
    category: 'sports',
    tags: ['climate', 'cities'],
    image: img('photo-1461896836934-ffe607ba8211'),
    hoursAgo: 53,
    views: 5290,
    author: 0,
    content: `The city marathon set a new participation record on Sunday, with 52,340 runners crossing the finish line — and organisers say it was also the event's first carbon-neutral edition.

Plastic water bottles were replaced with 140 refill stations, finisher shirts were made from recycled fabric, and every runner could choose to have a tree planted instead of receiving a medal.

## Race results

The men's race was won in 2:06:41, while the women's champion finished in 2:21:09, breaking the course record by 38 seconds.

> "The crowd at mile 20 was unbelievable. I've never heard anything like it," the women's winner said.

## Greener running

Organisers estimate the changes cut on-course waste by 60 percent. Around 31,000 runners chose a tree over a medal.

"We hoped for 10,000," the race director admitted. "Runners care about this more than we gave them credit for."`,
  },
  {
    slug: 'chipmakers-race-to-build-factories-closer-to-home',
    title: 'Chipmakers race to build factories closer to home',
    excerpt: 'Three new semiconductor plants have been announced this year as governments push to secure supply chains.',
    category: 'technology',
    tags: ['ai', 'markets'],
    image: img('photo-1518770660439-4636190af475'),
    hoursAgo: 60,
    views: 6870,
    author: 1,
    content: `Semiconductor makers have announced three new fabrication plants this year, part of a wave of investment driven by government subsidies and fears about fragile global supply chains.

The plants, together worth an estimated $48 billion, will produce chips for cars, data centres and consumer devices.

## Why it's happening

The chip shortage of recent years exposed how concentrated production had become. A single disruption could halt car assembly lines on the other side of the world.

> "Chips are the new oil, and nobody wants to depend on a single well," said industry analyst Kenji Arai.

## The obstacles

- **Skills.** Each plant needs thousands of specialised engineers and technicians
- **Water and power.** Fabs consume vast amounts of both
- **Time.** Most plants take four to five years to reach full production

Analysts expect the first of the new facilities to begin pilot production in 2028.`,
  },
  {
    slug: 'podcast-the-week-in-review',
    title: 'Podcast: The week in review — oceans, rates and a cup final miracle',
    excerpt: 'Our editors unpack the stories that defined the week, in 25 minutes.',
    category: 'world',
    tags: ['climate', 'markets', 'football'],
    image: img('photo-1495020689067-958852a7765e'),
    hoursAgo: 70,
    views: 3920,
    audio: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    author: 0,
    content: `Every Friday, editors from across The Wire Desk sit down to make sense of the week. This week:

1. **The ocean treaty** — what was agreed, what was left out, and why ratification is the real fight
2. **Interest rates** — why the central bank held, and what "a few more months of data" really means
3. **Harbour City** — how a second-tier side reached its first final in four decades

Press play above to listen, or subscribe wherever you get your podcasts.

## Show notes

- Ocean treaty explainer: see our *World* section
- Mortgage rate table: see our *Business* coverage
- Full match report: see *Sports*

*The audio in this demo is a royalty-free placeholder track.*`,
  },
  {
    slug: 'the-albums-everyone-will-be-talking-about-this-winter',
    title: 'The albums everyone will be talking about this winter',
    excerpt: 'From a long-awaited debut to a veteran\'s surprise return, our critics pick the season\'s essential records.',
    category: 'culture',
    tags: ['music'],
    image: img('photo-1514525253161-7a46d19cd819'),
    hoursAgo: 84,
    views: 4880,
    author: 1,
    content: `Winter is usually a quiet season for new music. Not this year.

Our critics have listened to dozens of upcoming releases. These are the ones worth clearing your calendar for.

## 1. *Northern Static* — The Hollow Coast

A debut five years in the making, and it shows. Shimmering guitars, unhurried songs and a closing track that runs eleven minutes and never drags.

## 2. *Paper Lanterns* — Ines Varga

The jazz pianist's first solo record in a decade, recorded live in a single night. Intimate, unpolished and quietly devastating.

## 3. *Concrete Gardens* — Dele & The Overpass

Big, brash and built for festival stages. The rare party record with something to say.

## 4. *Low Tide* — Mariko Hale

Ambient electronics that sound like the sea at 4am. Best heard on headphones on a long train journey.

> "The best albums this season aren't chasing trends. They sound like they were made by people who stopped checking the charts," says our music editor.`,
  },
  {
    slug: 'what-a-four-day-week-trial-taught-200-companies',
    title: 'What a four-day week trial taught 200 companies',
    excerpt: 'Most firms that tried it are keeping it, but managers say the hardest part was cutting meetings, not hours.',
    category: 'business',
    tags: ['startups'],
    image: img('photo-1504711434969-e33886168f5c'),
    hoursAgo: 96,
    views: 11240,
    author: 3,
    content: `Six months ago, 200 companies agreed to cut their working week to four days with no loss of pay. Today, 168 of them say they plan to keep it.

That's the headline finding from the final report of the country's largest four-day week trial, published this week.

## The results

- **Revenue** stayed broadly flat across participating firms
- **Staff turnover** fell by 41 percent
- **Sick days** dropped by around a third
- **Self-reported burnout** fell sharply

## What actually changed

Managers say the biggest shift wasn't the day off — it was how the other four days were spent.

> "We cut standing meetings in half. We stopped cc'ing everyone on everything. Honestly, we should have done that years ago," said the operations director of a mid-sized design agency.

## Not for everyone

Firms in healthcare, retail and manufacturing found the model harder to apply, often moving to staggered schedules instead. Twelve companies ended the trial early.

Researchers say the next phase will study whether the benefits last beyond the first year.`,
  },
];
