---
title: "Website Speed: How to Test It for Free and What to Fix"
description: Learn how to test your website speed for free, understand PageSpeed Insights and Core Web Vitals, and identify practical fixes for slow pages.
date: 2027-02-09T09:00:00-08:00
category: SEO
image: /articles/website-speed-test-and-fixes
imageAlt: A LinoCon Digital banner for Website Speed showing a laptop with a page speed gauge and a list of fixes such as reducing image size and using caching.
---

"Our website feels slow" is one of the most common things business owners say about their site. It's also one of the hardest to act on, because "slow" is vague. Slow for whom? On which page? On a phone or a laptop? Slow to appear, slow to respond, or jumpy while it loads?

The good news is that you don't need to be a developer, or pay for expensive software, to answer those questions. Free tools can test your pages, show you what visitors experience and point to the likely causes. Once you know what's actually happening, you can decide what to fix yourself, what needs help and what isn't worth worrying about.

This guide walks you through the whole process: why speed matters, what "website speed" really means, how to test your pages with Google's free PageSpeed Insights, how to read Core Web Vitals and performance scores, the most common reasons websites load slowly, which fixes to try first, and how to retest and keep an eye on things over time. There's a checklist at the end you can use every time.

## 1. Why website speed matters

Think about the last time you tapped a search result and stared at a blank or half-loaded page. Maybe you waited a few seconds. Maybe you went back and tapped the next result instead. Your customers do the same.

A slow website can:

- **Frustrate visitors** before they've seen anything about your business.
- **Interrupt browsing**, so people give up before reaching your services, prices or contact details.
- **Make it harder to complete an action**, such as filling in a form, booking an appointment or making a purchase, especially on a phone with a weaker connection.
- **Undermine trust.** A site that struggles to load can make a business feel less professional, even when the work it does is excellent.

Speed also connects to search visibility, and it's worth being precise about how. Search engines want to send people to pages that are useful and pleasant to use. Google considers page experience, including how quickly and smoothly pages load, as one of many signals. But **speed alone doesn't determine rankings.** A fast page with unhelpful content won't beat a slower page that answers the searcher's question much better. The main reason to improve speed is the people using your website. Better search visibility can follow, but it isn't guaranteed.

If you'd like to see where speed fits alongside the other technical foundations, our article [Technical SEO Explained](/articles/technical-seo-explained) gives the full picture.

## 2. What does website speed actually mean?

"Speed" isn't one thing. When a visitor opens a page, several different experiences happen one after another:

- **Initial loading:** How quickly does something useful appear on screen? A blank white page for several seconds feels broken, even if the rest arrives quickly afterwards.
- **Becoming usable:** Once content appears, can the visitor actually use it? Sometimes a page looks ready, but tapping a button or opening a menu does nothing for a moment because the browser is still busy.
- **Visual stability:** Does the page stay put? If text, buttons and images keep jumping around as new parts load, the page feels unstable and visitors may tap the wrong thing.

A page can be good at one and poor at another. That's why modern speed tools measure several things, not one.

### Why speed varies

The same page can feel fast for one visitor and slow for another. Performance depends on:

- **Device:** A new laptop processes pages much faster than an older, budget phone.
- **Network:** Fibre internet at the office is very different from a weak mobile signal in a parking lot.
- **Location:** The distance between the visitor and the server that hosts your website can add delay.
- **Browser:** Different browsers, and browser extensions, can behave differently.
- **Page complexity:** A simple contact page usually loads faster than a page full of large photos, videos, maps, chat widgets and tracking tools.

So when you test your website, you're taking a snapshot under particular conditions. That's useful, but it's never the whole story.

## 3. Free tool: how to test your website with PageSpeed Insights

**PageSpeed Insights** is a free tool from Google. It analyzes a single page and tells you how it performs on mobile and desktop, along with specific suggestions for improvement. You don't need an account.

### Step by step

1. **Go to** [pagespeed.web.dev](https://pagespeed.web.dev).
2. **Enter the full address of the page** you want to test, for example `https://yourbusiness.com/services/kitchen-renovations`. Start with your homepage, then test your other important pages one by one.
3. **Click "Analyze"** and wait. The test usually takes under a minute.
4. **Look at the Mobile tab first.** PageSpeed Insights shows mobile results by default. Mobile tests simulate a mid-range phone on a slower connection, so scores are usually lower than desktop. That's normal, and it's a good reminder of what many visitors experience.
5. **Then switch to the Desktop tab** and compare.

### What you'll see

The report has two main parts, and it's important to understand the difference:

- **"Discover what your real users are experiencing"** appears at the top **if** Google has enough data about your page or website. This is **field data**: measurements from real Chrome users who visited your site over the past 28 days. It's the most realistic picture you can get for free.
- **"Diagnose performance issues"** is the lower section. This is **lab data**: Google loads your page once in a controlled, simulated environment and measures what happens. It produces the familiar 0 to 100 **performance score**, a set of measurements and a list of **opportunities** and **diagnostics** explaining what's slowing the page down.

Many small business websites don't get enough visitors for field data to appear. If you see a message saying there isn't enough real-user data, don't worry. It doesn't mean anything is wrong; it simply means you'll rely on the lab results for now.

Remember that PageSpeed Insights tests **one page at a time** and gives a **snapshot**. It's a diagnostic tool, not a complete audit of every visitor's experience, and not a ranking report.

## 4. Understand the Core Web Vitals

**Core Web Vitals** are three measurements Google uses to describe the real-world experience of a page. Each one matches one of the experiences described above.

### Largest Contentful Paint (LCP): loading

LCP measures how long it takes for the **largest visible element** in the first screen, often a hero image, a large heading or a block of text, to appear. It's a good stand-in for "when does the page look loaded?"

### Interaction to Next Paint (INP): responsiveness

INP measures how quickly the page **responds visually** after a visitor interacts with it, for example by tapping a button, opening a menu or typing in a form. If the browser is busy running heavy scripts, the page can feel sluggish even after it has loaded.

### Cumulative Layout Shift (CLS): visual stability

CLS measures how much content **moves around unexpectedly** while the page is being used. Images without set dimensions, late-loading banners and ads, and web fonts swapping in can all push content down the page.

### Current thresholds

At the time of writing, Google's official guidance on [web.dev](https://web.dev/articles/vitals) describes a "good" experience as:

- **LCP:** 2.5 seconds or less
- **INP:** 200 milliseconds or less
- **CLS:** 0.1 or less

For each measurement, Google looks at the 75th percentile of visits, meaning roughly three out of four visits should meet the "good" threshold. Results are grouped as "Good", "Needs improvement" or "Poor". These definitions are updated from time to time, so check the official page if you're reading this later.

### Field data versus lab data

This distinction matters a lot when you read your results:

- **Field data** comes from real visitors on real devices and connections. It's what Google uses to assess Core Web Vitals, and it reflects how your page actually performs in the world. INP in particular can only be measured properly with real interactions.
- **Lab data** comes from a single simulated test. It's excellent for **diagnosing** problems and checking whether a change helped, because conditions are controlled and repeatable. But it may not match what your visitors experience.

Don't treat them as interchangeable. If your field data is "Good" but the lab score is middling, your visitors are probably having a fine experience. If the field data is "Poor", that's worth paying attention to even if a lab test looks reasonable.

You can also see Core Web Vitals for your whole website, based on field data, in the **Core Web Vitals** report in Google Search Console, once enough data is available.

## 5. What your performance score does, and does not, tell you

The big number at the top of the lab section, from 0 to 100, gets most of the attention. At the time of writing, 90 to 100 is shown in green, 50 to 89 in orange and 0 to 49 in red.

What the score **is**:

- A summary of several lab measurements from one simulated test.
- A useful **indicator** that a page might have performance problems worth investigating.
- A handy way to compare before and after a change, under similar conditions.

What the score **is not**:

- **Not a ranking score.** Google doesn't rank pages by their PageSpeed score.
- **Not a complete measure of website quality.** A page can score 100 and still be confusing, unhelpful or hard to contact you from.
- **Not perfectly stable.** Run the same test twice and the score may move a few points. Small changes up or down aren't meaningful.

Instead of focusing on the number, look at:

- **The specific opportunities and diagnostics.** These tell you *why* the page is slow, for example "Properly size images" or "Reduce unused JavaScript", and often estimate how much time each fix could save.
- **Real-user field data**, when it's available.
- **The experience on your most important pages.** A slightly slow blog post matters less than a slow booking page.

## 6. Common reasons websites load slowly

Every website is different, so the cause on your site may not be the cause on someone else's. These are the most common culprits, along with the symptoms you might notice.

### Oversized or uncompressed images

This is the number one cause of slow small business websites. A photo straight from a phone or camera can be several megabytes and thousands of pixels wide, even though it's displayed at a fraction of that size. Symptoms: pages with lots of photos load slowly; PageSpeed Insights suggests "Properly size images", "Efficiently encode images" or "Serve images in next-gen formats"; the LCP element is an image.

### Too many scripts and plugins

Each plugin, widget or feature can add code that the browser has to download and run. Over time, websites collect plugins that were installed for a test and never removed. Symptoms: "Reduce unused JavaScript", "Minimize main-thread work" or high Total Blocking Time; menus and buttons feel slow to respond.

### Render-blocking resources

Some files, often stylesheets and scripts, must load before the browser can show anything. If there are many of them, or they're large, the visitor sees a blank page for longer. Symptom: "Eliminate render-blocking resources".

### Slow server response

Before anything else can happen, your hosting server has to respond. Overloaded shared hosting, a server far from your visitors or a website that builds every page from scratch on each visit can all add delay. Symptom: "Reduce initial server response time" or a high Time to First Byte (TTFB).

### Unnecessary third-party tools

Chat widgets, social media feeds, embedded videos, maps, booking widgets, review carousels, advertising and multiple tracking tools all load code from other companies' servers. Each can be useful, but together they add weight and can slow interactions. Symptoms: diagnostics mention "Reduce the impact of third-party code" and name the services involved.

### Unoptimized fonts

Custom fonts make a brand look polished, but loading several font families, each in several weights, adds files to download. Fonts can also cause text to appear late or shift when they swap in. Symptom: suggestions about font display or text being invisible while fonts load.

### Bloated page elements

Very long pages with sliders, animations, background videos and dozens of sections can be heavy, even if each piece seems reasonable. Symptoms: "Avoid enormous network payloads" or "Avoid an excessive DOM size".

### Layout shifts

Images, ads or banners without reserved space push content around as they appear. Symptoms: a high CLS, and content that visibly jumps while you scroll.

## 7. What to fix first: practical website speed improvements

It's tempting to try to fix everything on the list. A better approach is to prioritize by **likely impact** (how much it will help) and **effort** (how hard it is). Here's a sensible order for most small business websites.

### 1. Resize and compress images

Usually the biggest win for the least effort.

- **Resize** images to roughly the largest size they'll actually be displayed. A photo shown about 1,200 pixels wide doesn't need to be 4,000 pixels wide.
- **Compress** them. Free tools such as Squoosh, or image optimization features in many website platforms, can cut file sizes dramatically with little visible difference.
- **Use modern formats** such as WebP or AVIF where your platform supports them. They're often much smaller than traditional JPEG or PNG files.
- **Lazy-load** images further down the page so they only load as visitors scroll towards them, but don't lazy-load the main image at the top, because that can slow your LCP.

### 2. Remove unnecessary scripts and plugins

Make a list of every plugin, widget and third-party tool on your site. For each one, ask: "Do we still use this? Does it earn its place?" Remove what you don't need. Where you have two tools doing the same job, keep one.

### 3. Enable appropriate caching

**Caching** stores copies of your pages and files so they don't need to be rebuilt or downloaded from scratch every time. Many hosts and platforms offer page caching and browser caching settings. A **content delivery network (CDN)** stores copies of your files on servers around the world, so visitors download them from somewhere nearby. Many modern hosts include one.

### 4. Review hosting and server response

If your diagnostics show slow server response, your hosting may be the bottleneck. Very cheap shared hosting can be slow when other websites on the same server are busy. Ask your host about performance options, or consider whether your website has outgrown its plan.

### 5. Defer non-critical resources

Scripts that aren't needed for the first view, such as chat widgets, some analytics or video players, can often be **deferred** so they load after the main content. Embedded videos and maps can be shown as a lightweight preview that only loads the full player when someone clicks.

### 6. Tidy up fonts

Use fewer font families and weights, host fonts efficiently, and use font settings that show text immediately while the custom font loads.

### 7. Reserve space for images and embeds

Give images and embedded content set dimensions so the browser can leave room for them before they load. This is one of the most effective fixes for layout shift.

### 8. Keep themes, plugins and platforms maintained

Updates often include performance improvements as well as security fixes. An outdated theme or plugin can slow your site and expose it to risk.

**An important note:** how you make each of these changes depends on your platform and setup. On a website builder, many settings are handled for you, and some can't be changed at all. On WordPress, plugins and hosting settings play a big part. On a custom-built site, a developer can usually make deeper improvements. If a suggestion in PageSpeed Insights doesn't make sense for your platform, that's normal.

## 8. Test more than your homepage

Many people test their homepage, see a decent score and stop there. But visitors often arrive on other pages, especially from search results, and those pages can perform very differently.

Test your:

- **Main service pages**, where people decide whether you're the right fit.
- **Product pages**, if you sell online, especially ones with large galleries.
- **Landing pages** used for ads or campaigns.
- **Contact, booking and quote pages**, where visitors take action. A slow, heavy form or booking widget can lose an enquiry at the very last step.
- **Popular articles** that bring in search traffic.

A page with a large embedded map, a booking calendar, a video or a long photo gallery can be much slower than the rest of your site. Finding those pages tells you where to focus.

## 9. Retest and monitor performance

Speed work is most effective when it's measured. A simple routine:

1. **Record a baseline.** Before changing anything, test your key pages and write down the mobile and desktop scores, the main lab measurements (LCP, CLS and Total Blocking Time) and any field data. A simple spreadsheet works well.
2. **Make one group of changes at a time.** For example, optimize all images first, then retest. If you change ten things at once, you won't know what helped, or what broke something.
3. **Retest under comparable conditions.** Use the same tool, the same pages and, ideally, run each test two or three times and look at the typical result, because scores naturally vary a little.
4. **Monitor real-user data over time.** Field data in PageSpeed Insights and the Core Web Vitals report in Google Search Console update gradually, over about four weeks, as new visits are measured. Don't expect field results to change the day after a fix.
5. **Recheck after big changes.** Adding a new plugin, a new section, a new tracking tool or a site redesign can all affect speed.

### Don't chase a perfect score

A score of 100 is satisfying, but it isn't the goal. Removing a useful booking widget, a helpful video or an accessible feature just to gain a few points can make the website worse for customers. The aim is a page that **loads quickly, responds smoothly, stays stable and still does everything your visitors need.** Performance improvements should never remove important functionality or make the site less accessible.

## 10. When to get professional help

Many speed improvements, like resizing images and removing unused plugins, are well within reach of a business owner. Other issues need someone with technical experience. Consider getting help when:

- **Poor performance persists** after you've optimized images and removed unnecessary plugins.
- **Complex scripts** or a heavy theme are slowing interactions and you're not sure what's safe to remove.
- **Hosting constraints** mean your server is consistently slow and you need advice on alternatives.
- **Layout shifts** keep happening and you can't find the cause.
- **Technical configuration** such as caching rules, CDNs, code splitting or server settings is involved.
- **Your website platform is limiting you**, and you suspect the problem is the foundation rather than individual pages.

When you do get help, prioritize the pages and changes that matter most to your business, such as your main service pages and your contact or booking flow, rather than trying to perfect every page at once.

## 11. How LinoCon Digital helps

Speed is easiest to get right when it's planned from the start, rather than patched on later. At LinoCon Digital, performance is part of how we plan, design, build and improve websites.

- With our [Website Creation](/services/website-creation) service, we design and build custom websites around each client's brand, audience, goals and requirements, not a generic pre-made template loaded with features you'll never use. Images are sized and compressed, modern formats are used, unnecessary scripts are left out and pages are built to load quickly and stay stable on phones as well as desktops.
- With [SEO Setup](/services/seo-setup), we check the technical foundations that affect how search engines and visitors experience your site, including speed and Core Web Vitals, and set up Google Search Console so you can monitor real-user performance over time.
- If your current website is already live and slow, we can review it remotely, find the likely causes and explain the options in plain language, from quick fixes to a rebuild where the foundation is the real problem.

We work online with businesses across Canada and the United States, so no site visit is needed. We won't promise a particular score, ranking, traffic increase or number of enquiries. We will focus on making your important pages faster, more stable and easier to use.

## Next steps

Pick your three most important pages and test them in PageSpeed Insights today, on mobile and desktop. Write down the results, look at the top suggestions and start with your images.

If your website still struggles after the basics, or you'd like a clear list of what to fix first, [request a free website audit](/#audit). And if you're thinking about a faster new website altogether, [book a free strategy call](/book) to talk it through.

For a broader yearly tune-up beyond speed, see [Get Your Website Ready for 2027](/articles/get-your-website-ready-for-2027).

## Practical website speed test checklist

- ☐ Test the homepage using Google PageSpeed Insights on both mobile and desktop.
- ☐ Test at least two important service, product or landing pages, not only the homepage.
- ☐ Review Core Web Vitals and tell field data apart from lab diagnostics where both are available.
- ☐ Check whether large images are slowing down the page, and resize or compress them appropriately.
- ☐ Review unnecessary plugins, scripts, widgets and third-party services.
- ☐ Check whether caching and content delivery settings are appropriate for the website.
- ☐ Look for layout shifts, delayed content and elements that make pages difficult to use.
- ☐ Record the baseline before making changes.
- ☐ Retest after improvements under comparable conditions.
- ☐ Prioritize a fast, stable, usable experience over chasing a perfect score.

## Frequently asked questions

### What is a good PageSpeed Insights score?

At the time of writing, 90 to 100 is shown as good, 50 to 89 as needing improvement and below 50 as poor. But the score is a lab diagnostic, not a ranking factor. If your real-user Core Web Vitals are "Good" and your pages feel quick on a phone, a score in the 80s is not a crisis.

### Why is my mobile score so much lower than my desktop score?

The mobile test simulates a mid-range phone on a slower connection, which is much less powerful than a typical desktop computer. Lower mobile scores are normal. Because many visitors use phones, the mobile result is still the one to pay most attention to.

### Why does my score change every time I run the test?

Lab tests are affected by small differences in network and server conditions each time they run. A few points up or down is normal. Run the test two or three times and look at the typical result.

### Will a faster website rank higher on Google?

Not automatically. Page experience is one of many signals, and relevance and helpful content matter much more. Improving speed makes your website easier to use, which is valuable in itself, but it doesn't guarantee better rankings.

### Does website speed really affect enquiries and sales?

It can. When pages are slow or unstable, some visitors leave before they find what they need or before they finish a form. The effect varies by business and audience, so the best approach is to make your key pages fast and easy to use and watch your own results.

### Can I improve website speed myself?

Often, yes, at least partly. Resizing and compressing images, removing unused plugins and widgets, and cutting back on heavy embeds are things many owners can do. Hosting, caching, code and server configuration are usually best left to someone experienced.

### How often should I test my website speed?

Test your key pages every few months, and always after adding new features, plugins, tracking tools or a redesign. Check the Core Web Vitals report in Google Search Console occasionally to see real-user trends.

---

*LinoCon Digital | Get found. Get chosen. Get growing.*
