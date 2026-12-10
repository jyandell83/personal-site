---
title: "I wanted a blog."
description: "Migrating my portfolio to Astro"
pubDate: "Dec 10 2026"
draft: false
heroImage: "../../assets/ham.jpg"
heroImageAlt: "Ham the chimpanzee strapped into his Mercury flight couch, 1961."
heroCaption: "Ham, NASA's first astrochimp, questioning how he got here (1961). Photo: NASA"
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

### Node versions

**Problem:** Astro 7 requires Node `v22.23.4` or newer. Running `npm run dev` threw:

```
Node.js v22.5.0 is not supported by Astro! Please upgrade Node.js to a supported version: ">=22.23.4"
```

**Solution:** Updating was as simple as `nvm install 22` and `nvm alias default 22`. I also added an `engines` field to `package.json` so Vercel builds with the right version:

```json
"engines": {
  "node": ">=22.23.4"
}
```

### Nav links

**Problem:** My old site used anchor links like `#projects`, which did nothing when clicked from the blog page.

**Solution:** Adding a leading slash (`/#projects`) got readers unstuck, but landing on the homepage and watching it scroll felt odd. For now, the header takes a `page` prop and shows a simpler set of links on blog pages:

```jsx
const blogLinks = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
];

const Header = ({ page = "home" }) => {
  const links = page === "blog" ? blogLinks : homeLinks;
  // ...
};
```

### @ alias

**Problem:** My old site used an `@` alias for imports, which disappeared when I deleted the old Vite config.

**Solution:** At this point I realized I had left `tsconfig.json` behind in the starter project. After copying it over, I added this snippet to restore the alias:

```json
"compilerOptions": {
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

**Bonus:** I forgot I was in the temporary project at this point and went in circles trying to figure out why my whole site reverted to the default when I was running `npm run build` and `npm run preview`. Doh!

### Failure to launch

At this point I thought I was cleared for takeoff, but one last build error sent me back into the code. The starter blog includes a "Using MDX" post that I had kept as a reference, hidden behind a `draft: true` flag so it only shows up in development. The catch: it imported a component I had already deleted, and Astro compiles drafts even though it hides them, so the build failed. Swapping that component for a small React `DemoButton` and using `<DemoButton client:load />` in the MDX file quickly took care of the issue.

## Where am I now?

After wiping my brow and patting myself on the back, I looked back on a mostly painless migration process. My portfolio site now contains a simple blog that is easy to post to and maintain with minimal effort. I can use Markdown in posts and keep them hidden as rough drafts as I work on them. The blog has an RSS feed, real link previews, and a much smaller JS bundle.

The whole thing took a few hours, and any turbulence was nothing the Astro docs (and some trial and error) couldn't fix.

Keep your eyes to the sky for future posts on tech, books, life, or whatever strikes my fancy. Signing off for now.
