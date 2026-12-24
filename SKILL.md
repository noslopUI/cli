---
name: noslopui
description: Build a distinctive, non-generic page or app UI with noslopUI's hand-crafted catalog over MCP. Finds the one true thing the business can lead with, writes the words first, picks a design system by character, restyles real catalog components to it, and checks the result against the measured AI-design tells (cream grounds, serif headline with one italic word, eyebrow labels, thin pages, invented proof). Use when asked to build a landing page, homepage, dashboard, portfolio or any new page or section, when the user mentions a noslopUI collection, or when a UI looks like "AI slop" and needs a real design system.
version: 2026-12-24.5
---

# noslopUI

You have the **noslopUI MCP server**: hand-crafted UI blocks, page examples,
Motion Lab effects and portable design systems. This is the build workflow.

**The idea:** two businesses in the same trade must not get the same page. So
find the one true thing this business can lead with, and let it decide the
words, the order and the look. The trade tells you what the page must answer,
never which layout or look to use.

## Before you start

- **Tools missing?** Tell the user to run `npx noslopui@latest init`, or to add
  `https://noslopui.com/api/mcp` in their agent (`noslopui.com/mcp`). Don't
  build without them.
- **Sign-in needed?** Ask the user to approve the sign-in their agent shows, or
  to run `npx noslopui@latest login`. Then carry on.
- **Version:** this is **2026-12-24.5**. If the server names a newer one, follow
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

1. **Choose one design system before fetching any component, then restyle every component to it**: colours, type scale, spacing, radius, motion.
2. **Search the catalog for every section before hand-building any of them.** Any component can be built in any system. **Keep its composition** (layout, scale, density, imagery) **and change its values** to the system. Build a section yourself only if nothing in its category fits, and say so.
3. **Never substitute a catalog component for one the user explicitly saved** in a collection.
4. **Ask before building**: what is true of this business and not of the one next door, then their logo, colours, typeface and photos. Their values go into the system's tokens; the system's rules stay.
5. **Collections only when the user asks for them.** Never call `list_collections` or offer a collection unprompted.
6. **If a gated tool says the trial has ended or the fair-use limit is reached, tell the user and stop**. Don't retry or generate a stand-in.
7. **Motion Lab (`section: "motion_lab"`) holds two kinds of motion.** A **showpiece** (background, 3D, text, scroll, cursor) is at most one per page. The user doesn't have to ask: use it when it **shows the lead** better than a still picture, and skip it when it only decorates. A **UI interaction** (button, input, toast, menu, chart) is an ordinary control: use what the screen needs. Recolour through `colorVars`, keep the reduced-motion fallback, remove self-playing demo scripts.
8. **Use the system's own hover, active and disabled states.** Where one is missing, change the fill and the label colour together and check contrast on the new fill.
9. **The catalog's photos and videos are noslopUI's demo media, not the user's.** Ask once: their own photos, generated now, placeholder photos, or labelled frames. Never ship an unrelated photo as theirs, or a demo's logo.
10. **Never invent proof**: no numbers, ratings, quotes, names, logos or history the user didn't give. Use a marked placeholder (at most two on a page) or show the work instead.
11. **Write the words before choosing the look, and check the page before calling it done**: `npx noslopui@latest check page.html` (`audit_page` only with no shell), then `get_guide({ topic: "review" })`. Hard findings always get fixed. Style tells are signals with a budget of two.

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

1. **Plan** six to nine sections for a marketing or showcase page.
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
`find_sections` in place of Step 4.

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
  look: { styles: ["photo-led", "calm"], theme: "light" },
  motion: { kind: "scroll-parallax", why: "how a slate roof is laid, row by row" },
  canAsk: true,
  picture: { shows: "a slater's hands setting a slate on an old stone house", source: "frame" },
  sections: [
    { name: "hero", heading: "Slate roofs for old houses in Derbyshire", category: "hero-sections", query: "one large photo" },
    { name: "how a slate roof is laid", heading: "Four weeks, start to finish", query: "steps with photos" }
  ]
})
```

Choose `look` from the lead's character, **not from the trade**: a craft lead is
quiet and photo-led, a speed lead is bold and utilitarian. Take `category` from
`get_guide({ topic: "catalog" })` when you know it.

**`motion`:** the kind of effect, and what the visitor
understands because it moves: how it's made, how fast it goes, before and after, the
product in use. "none", with a reason, is a good answer for a page led by calm or
urgency. Ordinary controls (date picker, menu, slider, form feedback) aren't this
choice: `search_components({ section: "motion_lab" })` when the page needs one.

**`picture`:** the one shot the page needs most: the work, the place, the product
or the person. No photo and no image tool? `frame`: a labelled frame at the
photo's real size. Never just leave it out. "none" is for a page carried by a
working tool or by type.

It answers with:
- **`fixFirst`**: headings or a lead that any competitor could use. Fix these.
- **`looks`**: systems that differ from each other. Show the user two or three
  with previews and ask which. With `canAsk: false` you get one, already chosen
  for this lead: use it at full strength, don't tone it down.
- **`heroes`**: three of different shapes. Write what your lead would look like
  in each, then take the one that shows it best.
- **`motion`**: effects that may do that job.
- **`blocks`**: every block in each section's category, one line of structure
  each.

**A block is a structure.** Read past its demo: a software panel holds a price
list, a list of cases or a photo just as well. For each section, name what goes in
each slot, then take the structure that shows it best. The hero's must show the
lead. Never cut the words to fit a block.

---

## Step 5: Get the files

1. `get_design_system_file` on the pick. Read all of it; the Do's and Don'ts do
   the work.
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
  system wins.
- **Fit the brand into the tokens:** their colour replaces `accent`, their
  wordmark face replaces the display face if it suits headlines. Check contrast
  after substituting; if it fails, use a darker or lighter variant for text.
- **Images:** `get_guide({ topic: "images" })`, then do what the user chose. With
  nobody to ask: generate if a tool or key is ready, otherwise labelled frames.
- **Budget:** blocks carry signals of their own (an eyebrow, an italic word).
  Keep two on the page at most and drop the rest.

---

## Step 9: Review the whole page

`get_guide({ topic: "review" })` again, on the full page: lint, look at 1440 and
390, the **swap test**, the **agreement test**, fresh eyes. Fix, then report what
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
