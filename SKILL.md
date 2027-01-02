---
name: noslopui
description: Design a distinctive, non-generic page, app UI, slide deck, poster, PDF, social post, email or video with noslopUI's hand-crafted catalog over MCP. Finds the one true thing the business can lead with, writes the words first, picks a design system by character, restyles real catalog components to it, and checks the result against the measured AI-design tells (cream grounds, serif headline with one italic word, eyebrow labels, thin pages, invented proof). Use when asked to build a landing page, homepage, dashboard, portfolio or any new page or section, or to design slides, a pitch deck, poster, document, carousel or motion graphic, when the user mentions a noslopUI collection, or when a UI looks like "AI slop" and needs a real design system.
version: 2027-01-02.1
---

# noslopUI

You have the **noslopUI MCP server**: hand-crafted UI blocks, page examples,
Motion Lab effects and portable design systems. This is the build workflow.

**The idea:** two businesses in the same trade must not get the same page. So
find the one true thing this business can lead with, and let it decide the
words, the order and the look. The trade tells you what the page must answer,
never which layout or look to use.

**The test:** a page is good when the right visitor understands it, believes it
and acts. Clever things that don't help with that are a cost: the owner has to
keep them working.

## Before you start

- **Tools missing?** Tell the user to run `npx noslopui@latest init`, or to add
  `https://noslopui.com/api/mcp` in their agent (`noslopui.com/mcp`). Don't
  build without them.
- **Sign-in needed?** Ask the user to approve the sign-in their agent shows, or
  to run `npx noslopui@latest login`. Then carry on.
- **Version:** this is **2027-01-02.1**. If the server names a newer one, follow
  `get_guide({ topic: "workflow" })` instead and mention once that
  `npx noslopui@latest update` refreshes the skill.
- **Track Steps 1 to 9** in your task list if you have one.
- Search, guides and checks are free. Code and DESIGN.md files need a paid plan
  or the free 3-day trial; the first such call starts it.

| Step | What | Tool |
|---|---|---|
| 0 | Collection build? Only if asked | `get_collection` |
| 1 | Trade card, then ask once | `get_guide` trade |
| 2 | Pick the lead | none |
| 3 | Page plan and the words | `get_guide` page-goals, copy |
| 4 | Look and blocks for the whole plan | `plan_page` |
| 5 | DESIGN.md and component code | `get_design_system_file`, `get_component_code` |
| 6 | Post the picks | none |
| 7 | Hero, then check it | `get_guide` layout, review |
| 8 | The rest | `get_guide` images |
| 9 | Review the whole page | `get_guide` review |

## The rules

1. **Choose one design system before fetching any component, then restyle every component to it**: type, spacing, radius, motion, and what each colour is for. **The colours themselves come from the business**: theirs if they have some, otherwise from what they work with. Check contrast.
2. **Every section does a job for the visitor**: it answers something that stops them, or moves them to the one action. Search the catalog first; a block's composition (layout, scale, density) is proven, so keep it and change its values. Build a section yourself when that shows the lead better, and say so.
3. **Never substitute a catalog component for one the user explicitly saved** in a collection.
4. **Ask before building**: what is true of this business and not of the one next door, then their logo, colours, typeface and photos. Their values go into the system's tokens; the system's rules stay.
5. **Collections only when the user asks for them.** Never call `list_collections` or offer a collection unprompted.
6. **If a gated tool says the trial has ended or the fair-use limit is reached, tell the user and stop**. Don't retry or generate a stand-in.
7. **Motion Lab (`section: "motion_lab"`) holds two kinds of motion.** A **showpiece** (background, 3D, text, scroll, cursor) is at most one per page. The user doesn't have to ask: use it when it **helps the visitor understand or decide**, and skip it when it only entertains. The same goes for anything interactive you build: the owner has to live with it. A **UI interaction** (button, input, toast, menu, chart) is an ordinary control: use what the screen needs. Recolour through `colorVars`, keep the reduced-motion fallback, remove self-playing demo scripts.
8. **Use the system's own hover, active and disabled states.** Where one is missing, change the fill and the label colour together and check contrast on the new fill.
9. **The catalog's photos and videos are noslopUI's demo media, not the user's.** Ask once: their own photos, generated now, placeholder photos, or labelled frames. Nobody to ask: generate. **Never draw objects, people, devices or places in SVG or CSS**: use a Motion Lab piece, an image, or lead with type. Never ship an unrelated photo as theirs, or a demo's logo.
10. **Never invent proof**: no numbers, ratings, quotes, names, logos or history the user didn't give. Use a marked placeholder (at most two on a page) or show the work instead.
11. **Write the words before choosing the look, and check the page before calling it done**: `npx noslopui@latest check page.html` (`audit_page` only with no shell), then `get_guide({ topic: "review" })`. Hard findings always get fixed. Style signals are notes, not faults.

**Not a web page or an app screen?** Slides, a poster, a PDF, a post, an email, a video:
`get_guide({ topic: "formats" })` and follow its steps instead of 1 to 9. The rules hold.

---

## Step 0: Is this a collection build?

Only if the user mentioned saved items, favourites or a collection. Then follow
**Path A** below. Otherwise don't mention collections.

---

## Step 1: Ask once

Work out the trade from the request and call
`get_guide({ topic: "trade", trade: "roofing" })`. The card says what this
trade's visitors must believe, leads seen in it, and facts worth asking for.

Then one short message. Every question can be skipped:

1. What do you do, where, and for whom?
2. What would your customers do if you weren't there, and why do they pick you
   instead?
3. Which jobs or customers do you want more of, and which do you turn away?
4. What can you show or prove: prices, dates, names, photos, reviews, licences?
5. What should a visitor do (call, book, order, write), and who answers, when?
6. Your logo, colours and typeface, and images: **a** your own photos, **b**
   generated now (an image tool or an image API key), **c** placeholder photos
   to replace later, **d** labelled frames that name the shot.

Add at most two questions from the card. Don't ask what they already told you.
**Don't ask for a tone:** everyone says "modern, professional". Take it from the
lead and from how they write. If they have a site or a reviews page, ask for the
link and read it first.

**If nobody can answer,** don't ask. Use every detail in the request, and state
what you assumed.

---

## Step 2: Pick the lead

List the true facts you have. Keep the one that passes all three:

- the business next door couldn't say it
- the customer cares
- the page can **show** it, not only claim it

"Quality", "experience" and "great service" fail the first test. Then write:

> This page leads with ___, so it opens with ___ and leaves out ___.

**Nothing usable from the user?** Take two different leads from the card, pick
one, mark it as an assumption and name the other in your report. Never invent a
date, a number, a name or a review to support it.

---

## Step 3: The page plan and the words

`get_guide({ topic: "page-goals" })` for the visitor's goal and
`get_guide({ topic: "copy" })`.

1. **Plan the visit.** Write the one action, then two to five things that stop this
   visitor from taking it (price, trust, area, time, "is mine worth it?"). Each one
   gets a section that answers it. Stop when they are answered: four strong
   sections beat nine thin ones.
   - The lead gets the first screen **and** the section after it.
   - Answer the card's beliefs somewhere on the page, in this business's order.
   - The first screen says in words what this is, where or for whom, and what
     to do.
   - **Leave out one thing this trade usually has**, because of the lead.
   - Offer one useful extra page from the card.
2. **Write every word** into `copy.md`: five headline candidates, the pick, then
   each section. Every heading carries a fact, not a label.

**App and content screens** (dashboards, settings, docs) have no lead. Plan them
by region from `page-goals`, then use `search_design_systems` and
`find_sections` in place of Step 4. A screen of a phone app is
the same with `surface: "mobile"`, one screen at a time.

---

## Step 4: The look and the blocks

Call `plan_page` with what you wrote:

```
plan_page({
  business: "Slate roofing on old houses, Derbyshire",
  surface: "marketing",
  lead: "Third generation laying slate by hand on listed houses",
  leadSource: "user",
  leavesOut: "24-hour emergency banner",
  action: "call Anna to book a roof inspection",
  doubts: [
    { doubt: "will it cost a fortune?", answeredIn: "price" },
    { doubt: "do they know listed buildings?", answeredIn: "how a slate roof is laid" }
  ],
  colours: { source: "subject", accent: "#4b5d6b", from: "wet Welsh slate; lead grey and lichen for the rest" },
  look: { styles: ["photo-led", "calm"], theme: "light" },
  motion: { kind: "scroll-parallax", why: "how a slate roof is laid, row by row" },
  canAsk: true,
  picture: { shows: "Anna's hands setting a slate on a stone roof, late light", source: "generate" },
  sections: [
    { name: "hero", heading: "Slate roofs for old houses in Derbyshire", category: "hero-sections", query: "one large photo" },
    { name: "how a slate roof is laid", heading: "Four weeks, start to finish", query: "steps with photos" },
    { name: "price", heading: "Most repairs cost £180 to £400", category: "pricing-sections" }
  ]
})
```

Choose `look` from the lead's character, **not from the trade**: a craft lead is
quiet and photo-led, a speed lead is bold and utilitarian. Take `category` from
`get_guide({ topic: "catalog" })` when you know it.

**`colours`:** their brand's if they have one (`theirs`). Otherwise `subject`: look
at what they work with (the material, the place, the uniform, the van) and take the
accent from it. Not the trade's usual blue. `system` only when neither says anything.

**`motion`:** the kind of effect, and what the visitor
understands because it moves: how it's made, how fast it goes, before and after, the
product in use. "none", with a reason, is a good answer for a page led by calm or
urgency. Ordinary controls (date picker, menu, slider, form feedback) aren't this
choice: `search_components({ section: "motion_lab" })` when the page needs one.

**`picture`:** the one shot the page needs most: the work, the place, the product
or the person. **Never draw an
object, a person, a device or a place in SVG or CSS**: it looks machine-made every
time. No photo and no image tool? "none", and let a price list, a map, a working
control or type carry the page; `diagram` only for labelled boxes, lines and real
numbers. `frame` only if the user asked for frames.

**No `plan_page` among your tools?** Your client is showing an old list: ask the user
to reconnect noslopUI later, and carry on. Write the same answers at the top of
`copy.md`, then use `search_design_systems` and `find_sections`.

It answers with:
- **`fixFirst`**: headings or a lead that any competitor could use. Fix these.
- **`looks`**: systems that differ from each other. Show the user two or three
  with previews and ask which. With `canAsk: false` you get one, already chosen
  for this lead: use it at full strength, don't tone it down.
- **`heroes`**: three of different shapes. Write what your lead would look like
  in each, then take the one that shows it best.
- **`motion`**: effects that may do that job.
- **`readyMade`**, on a section: a phone, a receipt, a date picker we already have.
  Use it instead of drawing one, with the user's content in it. It doesn't count as
  the page's one showpiece. **`fetchPieces`** names the ones to get for this page.
- **`blocks`**: every block in each section's category, one line of structure
  each.

**Nothing clearly fits?** Say so; don't settle quietly. Tell the user what is missing,
show the two or three closest previews, and invite them to look for themselves:
`noslopui.com/design-systems` for the look, `/explore` for blocks. They paste you the
link of one they like; the last part of it is the id to fetch. What they choose by eye
beats your guess. Nobody to ask: take the closest and say what you'd want to be better.

**A block is a structure.** Read past its demo: a software panel holds a price
list, a list of cases or a photo just as well. For each section, name what goes in
each slot, then take the structure that shows it best. The hero's must show the
lead; if you can show it better yourself, build that one (`layout`) and use blocks
for the sections around it. Never cut the words to fit a block.

---

## Step 5: Get the files

1. `get_design_system_file` on the pick. Read all of it; the Do's and Don'ts do
   the work. Its rules about look hold for any trade. Its lines about one trade
   (booking, claims, which photos) are for sites like that: skip them on yours.
2. The code for each block you'll use. With a shell, save it to files:
   `npx noslopui@latest get <id> --write ref/hero.tsx` keeps it out of the chat.
   Otherwise `get_component_code`.

Blocks are React with Tailwind classes. Converting to HTML or Vue is mechanical,
so never skip a good fit over its format.

---

## Step 6: The picks

Post one block the user can redirect from: the lead and its source, what you left
out, the headline and a runner-up, the system and why, the hero and why it beat the other two, the block for each section
(or "hand-built: no structure had X"), images, every assumption and
placeholder. If the user is there, "go ahead?" is enough. If not, continue.

---

## Step 7: Hero first, then check it

`get_guide({ topic: "layout" })` for sizes. Build the nav and hero only. Then
`get_guide({ topic: "review" })`: run the lint, look at the render if you can,
fix. The hero sets the type, colour and voice for the rest.

---

## Step 8: Build the rest

- **Restyle everything to the system.** Where a block's defaults conflict, the
  system wins on type, spacing, radius and what each colour is for.
- **Put the plan's colours into the system's roles:** the accent, and the grounds
  and neutrals leaning toward it. Their wordmark face replaces the display face
  if it suits headlines. Check contrast after substituting; if it fails, use a
  darker or lighter variant for text.
- **Images:** `get_guide({ topic: "images" })`, then do what the user chose. With
  nobody to ask: generate if a tool or key is ready, otherwise give the space to
  words, prices or a ready piece. No hand-drawn stand-ins and no empty boxes: list the photos the owner should take in your report.
- **Interactive parts:** only where they answer a doubt or take the action (a price
  by size, a free time, a before and after). The page must still work if one fails:
  the phone number and prices are plain text.

---

## Step 9: Review the whole page

`get_guide({ topic: "review" })` again, on the full page: lint, look at 1440 and
390, the **visitor test**, the **swap test**, the **agreement test**, fresh eyes. Fix, then report what
you changed, what you assumed, and every placeholder.

If the result doesn't land, change the lead or `browse_category` the weak
section. Don't re-prompt the same block.

---

## Path A: the user asked for a collection

`get_collection({ listId })` (or `name`). Items carry a `kind`; `designSystems`
lists the systems.

1. **Its design system wins.** Several: ask which. None: use Step 4's looks.
2. **Cover each section from the collection first**, always.
3. **Fill the gaps** with `plan_page` or `find_sections`, restyle them, and say
   which sections you filled in.

Steps 1 to 3 and 5 to 9 apply as usual.

---

## If a call refuses

- A `trial` field in a result means that call just started the user's trial.
  Tell them, with the end date.
- Trial ended or fair-use limit: stop and say so plainly. Search, guides and
  checks still work, so the plan can still be finished.
- Fetch only what the build uses. Re-opening an item is always fine.
