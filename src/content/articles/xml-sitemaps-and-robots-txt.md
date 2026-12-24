---
title: "XML Sitemaps and Robots.txt: What Small Business Owners Should Know"
description: Learn what XML sitemaps and robots.txt do, how they differ, and what small business owners should check to support search-engine crawling and discovery.
date: 2027-02-23T09:00:00-08:00
category: SEO
image: /articles/xml-sitemaps-and-robots-txt
imageAlt: A LinoCon Digital banner for XML Sitemaps and Robots.txt Explained, showing a website sitemap and a robots.txt file guiding search engine crawlers.
---

Somewhere on almost every business website there are two small files that most owners have never opened. One is usually called `sitemap.xml`. The other is called `robots.txt`. Visitors never see them, and most of the time nobody thinks about them.

Yet these two files help shape how search engines interact with your website. One helps search engines discover the pages you care about. The other tells search engine crawlers which parts of the site they may request. When they're set up well, they quietly do their jobs. When they're wrong, the results can range from mildly unhelpful to genuinely damaging, such as an entire website accidentally blocked from search engines.

This guide explains both files in plain language: what each one is, what it can and can't do, how they differ, the mistakes to avoid, and how to find and check them on your own website safely. It also explains when it's wise to ask a professional before changing anything.

## 1. Why these two files matter

XML sitemaps and robots.txt are part of your website's **technical SEO**, the behind-the-scenes setup that helps search engines access, crawl and understand your website. (Our article [Technical SEO Explained](/articles/technical-seo-explained) covers the full picture.)

Each file helps search engines in a different way:

- An **XML sitemap** says, in effect: "Here are the important pages on my website that I'd like you to know about."
- A **robots.txt file** says: "Here's where you may and may not go when you crawl my website."

Both are useful. But it's important to keep their role in proportion. Neither file replaces the things that matter most for search visibility: **useful content**, a **clear site structure**, **internal links** between your pages, and the other foundations of good SEO. A perfect sitemap won't help a page that offers searchers nothing, and a well-written robots.txt file won't make up for a confusing website.

Think of them as signposts. Helpful signposts make a well-organized place easier to explore. They can't make up for a building that's hard to navigate.

## 2. What is an XML sitemap?

An **XML sitemap** is a structured file that lists the URLs (web addresses) on your website that you want search engines to know about. "XML" is simply the format it's written in, a type of structured text that computers can read easily.

A very simple sitemap looks something like this:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourbusiness.com/</loc>
    <lastmod>2027-02-01</lastmod>
  </url>
  <url>
    <loc>https://yourbusiness.com/services/kitchen-renovations</loc>
    <lastmod>2027-01-15</lastmod>
  </url>
</urlset>
```

Each `<url>` entry contains a page address (`<loc>`) and, optionally, the date it was last meaningfully updated (`<lastmod>`). You don't need to write this yourself. Most website platforms create it for you.

### What a sitemap helps with

A sitemap can **support URL discovery**. Search engines mostly find pages by following links, but a sitemap gives them an extra, direct list. This is especially helpful when:

- Your website is **new** and has few links from other websites yet.
- Your website is **large**, with many pages that might be several clicks away from the homepage.
- You **publish or update pages often**, such as articles, products or listings.
- Some pages have **few internal links** pointing to them.

For a small, well-linked website of a dozen pages, search engines can usually find everything by following links anyway. A sitemap is still good practice: it's a clear, tidy list and makes it easy to check your pages in Google Search Console.

### What a sitemap doesn't do

This is the part most often misunderstood. A sitemap **does not guarantee** that search engines will crawl a page, index it (add it to their database of pages they may show) or rank it. It's a helpful suggestion. Search engines still make their own decisions about what to crawl, what to index and how to rank it, based mainly on the quality and usefulness of each page.

### It's not a page for visitors

An XML sitemap is written for search engines, not for people. Some websites also have an **HTML sitemap**, a normal web page that lists links to all the main pages for visitors who want an overview. That's a different thing. When SEO advice talks about "your sitemap", it usually means the XML file.

## 3. What information should a sitemap include?

A good sitemap is not a list of every address that exists on your website. It's a curated list of the pages you **want** search engines to discover and show.

### Include

- **Your important public pages:** homepage, service pages, product pages, about page, contact page, location or service-area pages, and articles.
- **The preferred, canonical version of each URL.** "Canonical" means the main, official version of a page. If the same page can be reached through several addresses, such as with and without `www`, with `http://` and `https://`, or with tracking codes added to the end, the sitemap should list only the one you want people to find. For most websites today, that's the `https://` version, consistently with or without `www`.

### Leave out

- **Redirected URLs.** If an old address now redirects to a new one, list the new one only.
- **Error pages.** Addresses that return "not found" (404) or other errors.
- **Duplicate versions** of the same page.
- **Pages intentionally excluded from search**, such as pages with a "noindex" instruction, thank-you pages, internal search results, login pages, shopping carts and account areas.
- **Private or customer-only content.** Anything behind a login shouldn't be listed.

Listing pages you don't want indexed sends mixed signals. It's like handing someone a map that marks rooms they're not allowed to enter.

### Automatic sitemaps still need checking

Most modern website platforms and SEO tools **generate sitemaps automatically**. WordPress creates one by default, and SEO plugins often replace it with their own. Shopify, Squarespace, Wix and many other builders create one too. Custom-built websites often generate one as part of the build.

That's convenient, but it's still worth checking the output occasionally. Automatic sitemaps can sometimes include things you don't want, such as tag pages, test pages, image attachment pages or old content, or miss pages that were added in an unusual way. A quick look a few times a year, and after any major website change, is a good habit.

### A note on larger sites

Very large websites can split their URLs across several sitemap files, connected by a **sitemap index**, a file that lists other sitemap files. Each individual sitemap can hold up to 50,000 URLs. Small business websites rarely come close, but you may still see a sitemap index if your platform organizes pages, posts, products and images into separate sitemaps.

## 4. What is robots.txt?

**Robots.txt** is a plain-text file, usually placed at the root of a website, for example `https://yourbusiness.com/robots.txt`. It gives **compliant crawlers**, the automated programs search engines use to visit websites, instructions about which URL paths they may request.

"Compliant" is an important word. Reputable search engine crawlers like Googlebot and Bingbot follow robots.txt instructions. Other bots may ignore them entirely.

A simple robots.txt file might look like this:

```text
User-agent: *
Disallow: /admin/
Allow: /admin/public-help/

Sitemap: https://yourbusiness.com/sitemap.xml
```

Here's what each part means, in plain words:

- **User-agent** names which crawler the instructions are for. An asterisk (`*`) means "all crawlers". You can also write rules for a specific crawler, such as `User-agent: Googlebot`.
- **Disallow** tells crawlers not to request URLs that start with a certain path. `Disallow: /admin/` means "don't crawl anything in the admin area".
- **Allow** makes an exception within a disallowed area. In the example, crawlers may still visit `/admin/public-help/` even though the rest of `/admin/` is off limits.
- **Sitemap** tells crawlers where to find your XML sitemap. This line is optional but helpful.

A robots.txt file that says `Disallow:` with nothing after it, or contains no Disallow rules, effectively allows crawlers everywhere. That's perfectly normal for many small business websites.

You don't need to learn the full syntax. What matters is understanding what the file is for, and recognizing when something looks wrong.

## 5. XML sitemap vs. robots.txt: what's the difference?

The simplest way to remember the difference:

- **An XML sitemap suggests which important URLs should be discovered.** It's an invitation: "Please look at these pages."
- **Robots.txt gives crawler access instructions for paths on the site.** It's a set of directions: "You may go here, but not there."

| | XML sitemap | Robots.txt |
|---|---|---|
| Main job | Helps search engines discover important URLs | Tells crawlers which paths they may request |
| Usual location | `/sitemap.xml` (varies by platform) | `/robots.txt` (always at the root) |
| Format | Structured XML list of URLs | Plain text rules |
| Guarantees indexing? | No | No |
| Keeps pages out of search? | No | Not reliably |
| Protects private information? | No | No |

**One doesn't replace the other.** Most websites benefit from having both, and their settings should **agree** with each other and with how you intend the site to behave. For example, if your sitemap lists a page, robots.txt shouldn't block it. That's a contradiction: you're inviting crawlers to a page and then telling them they can't go in.

## 6. What robots.txt cannot do

This is the most important section of this guide, because misunderstandings about robots.txt cause real problems.

### Robots.txt is not a security or privacy tool

The robots.txt file is **public**. Anyone can type `/robots.txt` after your domain and read it. Listing private areas there can actually point curious people towards them. And bots that don't follow the rules, including many that aren't search engines, can simply ignore it.

**Private or sensitive information must be protected with proper access controls**, such as a password, a login system or server-level restrictions. Customer files, internal documents, staff areas, test sites and anything confidential should never rely on robots.txt for protection.

### Blocking crawling is not the same as keeping a page out of search

Many people assume that if they "Disallow" a page in robots.txt, it won't appear in search results. That's not reliable.

Robots.txt stops compliant crawlers from **reading** a page. But if search engines discover the page's address some other way, for example through a link from another page or another website, they may still **list the URL** in search results without having crawled its content. Sometimes these results show just the address with little or no description.

### How to keep a public page out of search results

For a page that's publicly accessible but that you don't want to appear in search, the usual approach is a **noindex** instruction. This is a small piece of code on the page itself (a "robots" meta tag), or an instruction sent by the server (an "X-Robots-Tag" header), that tells search engines not to include the page in their results.

There's a crucial detail here: **a crawler must be able to access the page to see the noindex instruction.** If you block the same page in robots.txt, the crawler can't read it, never sees the noindex, and the URL may still appear in results. So don't block a page in robots.txt as a way to apply noindex. The two work against each other.

In summary:

- **To protect private content:** use passwords or access controls.
- **To keep a public page out of search results:** use noindex, and let crawlers access the page so they can see it.
- **To keep crawlers out of areas with no search value** (such as endless filter combinations or internal search results): robots.txt can help, understanding that it isn't a privacy tool or a guaranteed de-indexing method.

If a page is already showing in Google and you need it removed quickly, Google Search Console has a **Removals** tool for temporarily hiding URLs while a permanent fix (noindex, password protection or deleting the page) takes effect.

## 7. Common mistakes small businesses should avoid

These mistakes are more common than you might expect, and some can affect your whole website.

### Accidentally blocking the whole site

The most damaging robots.txt mistake is just two lines long:

```text
User-agent: *
Disallow: /
```

This tells all compliant crawlers not to crawl **anything** on the website. It's often added on purpose to a test (staging) version of a site under construction, and then accidentally carried over to the live site at launch. Some platforms also have a setting, such as "Discourage search engines from indexing this site" in WordPress, that can be left switched on by mistake. If your website has launched and isn't appearing in search at all, this is one of the first things to check.

### Blocking important resources

Search engines need to load the files that make your pages look and work properly, such as stylesheets, scripts and images, to understand them as visitors see them. Blocking folders containing those files can stop search engines from rendering your pages correctly.

### Assuming Disallow removes a URL from search

As explained above, Disallow stops crawling, not necessarily indexing. Use noindex or access controls instead, depending on your goal.

### Listing non-canonical or redirected URLs in the sitemap

Sitemaps full of redirected addresses, duplicate versions or pages marked noindex send mixed signals and make your sitemap reports harder to read.

### Leaving outdated URLs in a sitemap

Pages you've deleted or replaced should be removed from your sitemap. A sitemap that's months out of date is less useful.

### Editing a live robots.txt file without understanding the impact

A small change in robots.txt can affect your entire website. Copying rules from another website, from a forum post or from an old guide, without understanding what they do on **your** site, is a common way to cause problems. Every website is set up differently.

## 8. How to find and check these files

You can look at both files safely in your web browser. Looking changes nothing.

### Finding robots.txt

Type your domain followed by `/robots.txt` into your browser, for example `https://yourbusiness.com/robots.txt`. The file always lives at the root of the domain, so if it exists, this is where you'll find it.

What to look at:

- **Does the file load?** If you get a "not found" page, you don't have one. That isn't a disaster: search engines treat a missing robots.txt as permission to crawl everything. But it's worth knowing.
- **Is there a `Disallow: /` under `User-agent: *`?** If so, and your website is live, that's urgent to investigate with your web professional.
- **What's being disallowed?** Admin areas, carts and internal search pages are usually fine to block. Your services, products, articles or the folders containing your images, stylesheets and scripts usually are not.
- **Is there a Sitemap line?** It's optional, but it's a handy way to find your sitemap.

### Finding your XML sitemap

The exact location and generation method vary by platform. Try these approaches:

1. **Check robots.txt** for a `Sitemap:` line with the address.
2. **Try common addresses**, such as `/sitemap.xml`, `/sitemap_index.xml` or `/wp-sitemap.xml` (common on WordPress).
3. **Check your website platform or SEO plugin settings**, which often show the sitemap address.
4. **Ask your web designer or developer**, who should know where it is and how it's generated.

If you find a **sitemap index** (a list of other sitemaps), click through to the individual sitemaps to see the actual page addresses.

What to look at:

- Are your **important pages listed**, such as your homepage, main service pages and key articles?
- Are the addresses the **preferred versions**, for example all `https://`, all with or without `www` consistently?
- Are there pages listed that **shouldn't be**, such as old pages, test pages, thank-you pages or obvious duplicates?

### Use Google Search Console

[Google Search Console](https://search.google.com/search-console) is free and the most useful place to see how Google is handling your sitemap and pages. Once your website is verified:

- **Sitemaps report:** submit your sitemap address and see whether Google could read it, when it last did, and how many URLs it found.
- **Page indexing report:** see which pages are indexed and which are not, grouped by reason, for example "Blocked by robots.txt", "Excluded by 'noindex' tag", "Page with redirect" or "Crawled, currently not indexed".
- **URL Inspection tool:** check any single address to see whether it's indexed, whether crawling is allowed and which version Google treats as canonical.
- **robots.txt report** (in Settings): see which robots.txt files Google found for your site, when it last fetched them and whether there were any problems reading them.

Bing has a similar free tool, **Bing Webmaster Tools**, where you can also submit your sitemap.

If you haven't set up Search Console yet, our guide to [free SEO steps to take before you pay for SEO](/articles/free-seo-steps-before-you-pay) walks you through it.

### Reading the reports calmly

Seeing a long list of "not indexed" URLs can be alarming, but **not every excluded URL is a problem.** Redirected pages, duplicates, pages you deliberately set to noindex and old addresses are supposed to be excluded. What matters is whether your **important** pages are indexed, and whether anything is excluded that shouldn't be, such as a key service page marked "Blocked by robots.txt".

Also remember that these reports are **useful diagnostic information, not a guarantee.** Submitting a sitemap or requesting indexing tells Google about a page; it doesn't force Google to index it.

## 9. A safe small-business website checklist

Use this checklist to review both files. Everything here can be done by looking, without changing anything.

- ☐ Locate the website's robots.txt file, usually at the root path `/robots.txt`.
- ☐ Find the XML sitemap or sitemap index; confirm the address from your website platform or robots.txt where available.
- ☐ Check that the sitemap contains the preferred, canonical URLs for important public pages.
- ☐ Look for redirected URLs, error pages, duplicate versions and outdated URLs that shouldn't be listed.
- ☐ Confirm that important public pages aren't unintentionally blocked by robots.txt.
- ☐ Don't use robots.txt to protect private, confidential or customer-only information; protect private areas with a login or password.
- ☐ Check that the sitemap is submitted or otherwise known to the relevant search engines, and use Search Console to review Google's reporting.
- ☐ Review indexing reports for unexpected exclusions or errors, understanding that not every excluded URL is a problem.
- ☐ Back up configuration files and get professional help before making unfamiliar changes.

### Before you change anything

If your review suggests something needs changing:

1. **Take a backup** of the current robots.txt file (copy and paste its contents into a document) and note your current sitemap settings.
2. **Write down what you plan to change and why.**
3. **If you're not completely sure what a rule does, ask someone qualified** before you edit the live file.
4. **After any change, check again** in your browser and in Search Console's robots.txt report and URL Inspection tool.

## 10. When to ask a web professional for help

Many small business websites have simple setups: one automatically generated sitemap and a short robots.txt file. Reviewing them is straightforward. Professional support is sensible when your situation is more complex, for example:

- **Multiple sitemap files** or a sitemap index you're not sure how to interpret.
- **A complex content management system** with plugins that each affect sitemaps or crawling.
- **Ecommerce filters and sorting options** that create many URL variations, where crawl rules need careful planning.
- **Staging or test environments** that need to stay out of search without accidentally blocking the live site.
- **International versions** of your website for different countries or languages.
- **Unexpected indexing changes**, such as pages suddenly dropping out of search results or a jump in excluded pages.
- **Uncertainty about what should be crawled** and what shouldn't.

Above all, **don't copy directives from another website** without understanding your own setup. A rule that's right for a large online store might block important pages on a small service business website.

## 11. How LinoCon Digital helps

At LinoCon Digital, technical foundations like sitemaps and crawl settings are part of planning and launching a website properly, not something to fix after problems appear.

- Our [SEO Setup](/services/seo-setup) service configures and checks your XML sitemap so it lists your preferred, canonical public pages; reviews robots.txt so it allows search engines to reach what matters and doesn't block important pages or resources; makes sure pages that shouldn't be in search are handled correctly; and sets up Google Search Console and Bing Webmaster Tools so you can see how your pages are being discovered and indexed.
- Our [Website Creation](/services/website-creation) service builds custom websites around each client's brand, audience, goals and requirements, with a clear structure, consistent URLs and correct sitemap and crawl settings in place from launch day, including making sure no "block everything" rule is left behind from development.
- When your foundations are sound, [Backlink Building](/services/backlink-building) can help other relevant websites point to your pages.

Configuration should reflect your actual website structure and business needs, so we look at how your site is built before recommending anything. We work remotely with businesses across Canada and the United States. We can't promise rankings, indexing, traffic or leads, because search engines make those decisions. We can make sure your website gives them clear, correct instructions.

## Next steps

Open your browser and look at `yourbusiness.com/robots.txt` and your sitemap today. Check them against the list above, then look at the Page indexing report in Google Search Console.

If anything looks unusual, or you're simply not sure what you're looking at, [request a free website audit](/#audit) and we'll review your sitemap, robots.txt and indexing for you. If you're planning a new website or SEO setup, [book a free strategy call](/book) to talk through your technical foundations.

For a beginner-friendly overview of how SEO setup fits together, see [What Is SEO Setup? A Beginner's Guide for Small Businesses](/articles/what-is-seo-setup).

## Frequently asked questions

### Does every website need an XML sitemap?

It's not strictly required. Search engines can discover pages by following links, and a small, well-linked website may be found without one. But a sitemap is easy to have, helps with discovery, especially for new or growing sites, and makes Search Console reports more useful. It's good practice for almost every business website.

### Does every website need a robots.txt file?

No. If there's no robots.txt file, compliant crawlers assume they may crawl everything. Many small websites have a short one anyway, often with a Sitemap line. What matters most is that, if you have one, it doesn't block anything important.

### How do I submit my sitemap to Google?

In Google Search Console, open the Sitemaps report, enter your sitemap's address (for example `sitemap.xml`) and click Submit. You can also list the sitemap in your robots.txt file. Submitting helps Google find it, but doesn't guarantee every listed page will be indexed.

### Will blocking a page in robots.txt remove it from Google?

Not reliably. Blocking stops Google from crawling the page, but the address can still appear in results if it's linked from elsewhere. To keep a public page out of search, use a noindex instruction and let Google crawl the page so it can see it. To protect private content, use a password or login.

### How often should my sitemap be updated?

Ideally, automatically, whenever you add, remove or significantly change pages. Most platforms do this for you. Check it a few times a year, and after any redesign, platform move or large batch of new pages.

### Should I list every page of my website in the sitemap?

No. List the pages you want search engines to discover and show, in their preferred, canonical versions. Leave out redirects, errors, duplicates, noindex pages, private areas and utility pages like carts or thank-you pages.

### Can a robots.txt mistake really hurt my website?

Yes. A single line such as `Disallow: /` can stop search engines from crawling your whole site, and blocking the wrong folders can stop them from seeing your pages properly. That's why it's worth checking the file and getting help before changing it.

---

*LinoCon Digital | Get found. Get chosen. Get growing.*
