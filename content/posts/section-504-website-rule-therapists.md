---
title: "The Section 504 website rule: what therapists who take Medicaid or Medicare need to know"
seoTitle: "Section 504 Website Rule for Therapists | CLC Creative"
description: "If your practice takes Medicaid or Medicare, your website has an accessibility deadline. What the HHS Section 504 rule requires, and when."
date: "2026-12-12T12:00:00.000Z"
order: 1
sources:
  - label: "HHS press release: Office for Civil Rights extends web and mobile accessibility compliance deadline (May 7, 2026)"
    url: "https://www.hhs.gov/press-room/hhs-extends-mobile-and-web-accessibility-deadline.html"
  - label: "Federal Register: Extension of compliance dates, accessibility of web content and mobile applications (May 11, 2026)"
    url: "https://www.federalregister.gov/documents/2026/05/11/2026-09266/extension-of-compliance-dates-for-nondiscrimination-on-the-basis-of-disability-accessibility-of-web"
  - label: "Administration for Community Living: Section 504 overview"
    url: "https://acl.gov/node/10887"
  - label: "National Federation of the Blind: lawsuit over the delay of accessibility rules"
    url: "https://nfb.org/node/16539"
---

If your practice takes Medicaid or Medicare, federal disability law most likely covers your website. In 2024 the Department of Health and Human Services gave that obligation a technical standard and a deadline, and it's easy to miss.

I'm a designer, not your attorney. This post covers what the rule says and where therapy websites usually fall short. For how it applies to your practice, talk to someone who does compliance for a living.

## What the rule is

Section 504 of the Rehabilitation Act of 1973 prohibits disability discrimination in any program or activity that receives federal financial assistance. HHS lists hospitals and doctors that accept Medicaid or Medicare among those covered, and courts have treated those payments as federal financial assistance for decades. If you bill either one, assume the rule applies and confirm it with your attorney.

In May 2024, HHS updated its Section 504 regulations. One update names a specific standard for websites and mobile apps: the Web Content Accessibility Guidelines (WCAG), version 2.1, Level AA. Before that, accessibility was a general duty with no agreed way to measure it.

## The deadlines

The 2024 rule gave practices with 15 or more employees until May 11, 2026, and smaller practices until May 10, 2027. On May 7, 2026, HHS pushed both dates back a year:

- 15 or more employees: May 11, 2027
- Fewer than 15 employees: May 10, 2028

Most solo and small group practices fall into the second group.

The extension changed the dates and nothing else. The standard and the scope are the same. It's also being challenged: in May 2026, the National Federation of the Blind sued HHS and the Department of Justice in federal court, arguing the agencies skipped the required public comment process. Check where that case stands before you plan around either date.

The deadlines are for meeting the WCAG standard. Section 504 itself has banned disability discrimination since 1973, and a client who can't use your website can't book with you today, whatever the calendar says.

## Where therapy websites usually fall short

WCAG 2.1 AA is a long technical document. These are the spots where therapist sites commonly fall short:

- **Low contrast.** Light gray text on white, or white text on pale sage, often falls below the 4.5:1 contrast ratio AA requires for body text.
- **Missing alt text.** A screen reader announces "image," or reads out a file name like IMG\_4471.jpg. (I wrote a separate post on [how to write alt text](../alt-text-therapy-website/).)
- **No keyboard path.** Someone who navigates with a keyboard needs to reach every link, button, and form field with the Tab key, and see where they are. Many templates hide the focus outline because a designer thought it looked messy.
- **Unlabeled forms.** Contact forms whose only labels are placeholder text that disappears as soon as you start typing.
- **Headings picked for size.** When a heading level is chosen because it looks right, screen reader users lose the outline of your page.
- **Video without captions.**
- **Things that move on their own.** Carousels, scrolling banners, and autoplay video that run longer than five seconds need a way to pause them.
- **Inaccessible PDFs.** Intake forms posted as scanned images can't be read by a screen reader. The rule has a narrow exception for some older documents, so ask your attorney before you assume your intake packet qualifies.

The rule also covers content you provide through a vendor, so a scheduling portal or client portal you send people to is part of the picture.

## A word about accessibility widgets

You've probably seen the little toolbar icon some sites add, promising one-click compliance. The rule measures whether your site itself conforms to WCAG 2.1 AA, and a widget sitting on top of an inaccessible site leaves the underlying problems in place. I don't recommend them.

## Where to start

1. Run your homepage through [WAVE](https://wave.webaim.org/), a free checker from WebAIM. It flags contrast problems and missing alt text in a few seconds. Automated tools only catch part of WCAG, so a clean result is a starting point.
2. Put your mouse away and use your site with only the Tab and Enter keys. Can you always see where you are? Can you reach the button that books a consult?
3. Read your alt text out loud without looking at the images.
4. Ask your scheduling or client portal vendor how their product meets WCAG 2.1 AA.

Every site I build meets WCAG 2.1 AA from launch day. If you're due for a new site anyway, [see the packages](../../packages/).
