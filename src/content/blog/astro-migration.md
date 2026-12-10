---
title: "I wanted a blog."
description: "Migrating my portfolio to Astro"
pubDate: "Dec 09 2026"
draft: true
heroImage: "../../assets/blog-placeholder-1.jpg"
---

## Why switch at all?

The desire to write has been a nagging voice in the back of my head for the past few months. My writing chops have withered significantly since my salad days of undergrad, and with the ascension of AI in the past couple of years, I have felt those withered muscles trembling in anticipation of being shed like some sort of vestigial tail. As much as I recognize the benefit of AI, I couldn't let myself become a meat puppet of big tech. Writing is a way to develop a unique voice, and writing, like anything really, becomes easier and stronger with exercise. What better way to flex those muscles than starting a web blog? Call it a throwback to the simpler days of the nascent internet or simply a way to stake out my own little claim on the wider web.

## Enter Astro.

As a software developer and technology enthusiast, I juggle a lot of projects. The last thing I wanted was another complex codebase to maintain. Getting lost in the weeds of developing a blog template was not appealing when the fundamental goal was getting ideas and words flowing. I weighed a few options: using a database to house content, using plain HTML, and using other products such as Hashnode. Ultimately, I settled on Astro and embarked on a migration of my portfolio from a React SPA (single-page application) to the uncharted territory, for me at least, of Astro.

## Why become an Astronaut?

Astro is built for content-driven websites like, you guessed it, web blogs. A few of the benefits that really sold me on the framework include, but are not limited to:

- Zero JavaScript by default. Less JS, more speed.
- Support for React, as well as other frameworks. Being able to plop my old components into Astro without a lot of fuss was very persuasive.
- Link preview and SEO benefits, since crawlers don't run JS.

## We have liftoff.

I wanted this blog to be included as a subsection of my portfolio. The stages of my migration, in rough order:

1. Branched my existing site so I could abort and abandon ship if things got hairy.
2. Scaffolded a throwaway Astro starter blog. As simple as running a command in my terminal.
3. Followed the Astro wizard and was quickly rewarded with a functional default blog running on my machine.
4. Took some time to explore this strange new world, poking around in the default blog to figure out how things connect and the bare minimum I needed for my purposes.
5. Plucked what I needed from the starter blog and shoehorned it into my existing site. Installed a few dependencies, and I was off and running.
6. Refactored some CSS to keep things consistent, swapped some of the Astro files for my old React components, and we were in orbit.

## Mission complications.

- Node versions
- Nav links
- @ alias
- Build failures (MDX)

## Where am I now?

After wiping my brow and patting myself on the back, I looked back on a relatively painless migration process. My portfolio site now contains a simple blog that is easy to post to and maintain with minimal effort. I can use Markdown in posts and keep them hidden as rough drafts as I work on them. The blog has an RSS feed, real link previews, and a much smaller JS bundle.

The whole thing took a few hours, and any issues that came up were resolved quickly by referencing the Astro docs.

Keep your eyes to the sky for future posts on tech, books, life, or whatever strikes my fancy. Signing off for now.
