# Chrome Web Store listing: Elite Apply 1.2.0

Upload: https://chrome.google.com/webstore/devconsole
Package: `build/elite-apply-1.2.0-store.zip` (rebuild with `npm run package:store`)
Images: `store/images/` (rebuild with `node store/make-assets.mjs` and `node store/make-icon.cjs`)

Paste each section into the matching field in the Developer Dashboard.

---

## Package tab

Upload `build/elite-apply-1.2.0-store.zip`. The version (1.2.0) must be higher than the last one you uploaded.

## Store listing tab

**Name** (comes from the package): Elite Apply — Auto Job Applier

**Summary** (from the package, max 132 characters):
Fills job applications on LinkedIn, Indeed, company career sites and every major ATS

**Description**:

```
Elite Apply fills job applications for you, from your own profile, and works through your job queue while you get on with your day.

Connect it to your AiJobToolkit account and it can:

• Apply from your queue: LinkedIn Easy Apply, Indeed and company career sites (Greenhouse, Lever, Workday and more), in the browser where you're already signed in.
• Answer from your profile: contact details, work history and screening questions. AI fills anything else from your résumé, and stops when it isn't sure.
• Pick the right résumé: the one that fits each job best, in the job's regional format.
• Check a job before you apply: an ATS keyword score against your résumé, missing keywords, and red flags like "no visa sponsorship" or pay below your target.
• Write a cover letter: only when a form asks for one, from your real experience.
• Autofill the page you're on: open any application form and click "Autofill this page".

You stay in control:
• Choose Assist (fills the form and waits for you to press Submit) or Auto (submits when nothing is missing) for each site.
• Set a daily limit per site and the times it runs.
• Sign-ins, CAPTCHAs and legal questions are always handed to you. It never sees or stores your passwords.

Your profile, answers, résumés and rules live in your AiJobToolkit account at aijobtoolkit.com. A free account is needed; some features (auto-apply, cover letters) need a paid plan.

Support: support@aijobtoolkit.com
```

**Category**: Workflow & Planning (alternative: Tools)

**Language**: English

**Graphic assets** (all in `store/images/`):
| Field | File | Size |
|---|---|---|
| Store icon | `store-icon-128.png` | 128×128 |
| Screenshots (in this order) | `screenshot-1.png` … `screenshot-4.png` | 1280×800 |
| Small promo tile (required) | `promo-small.png` | 440×280 |
| Marquee promo tile (optional) | `promo-marquee.png` | 1400×560 |

The screenshots show the extension's real popup with sample data (made-up jobs, companies and person).

**Official URL**: https://aijobtoolkit.com (verify the domain in Google Search Console first if you want it shown as verified)
**Homepage URL**: https://aijobtoolkit.com
**Support URL**: https://aijobtoolkit.com/contact

## Privacy practices tab

**Single purpose**:

```
Elite Apply fills in job application forms for the signed-in user from their AiJobToolkit profile, and works through the jobs they have queued in their AiJobToolkit account.
```

**Permission justifications**:

- **storage**: `Stores the user's sign-in key for their AiJobToolkit account, the on/off switch, and the progress of the application currently being filled, so it survives the service worker restarting.`
- **alarms**: `Checks the user's job queue once a minute while the extension is turned on, and enforces time limits on an application in progress.`
- **notifications**: `Tells the user when an application needs them (a sign-in, CAPTCHA or unanswered question) or when the queue is paused.`
- **tabs**: `Opens each queued job's application page in a minimised window, follows it when the site redirects to a new tab, and reads the active tab's URL so "Autofill this page" acts on the page the user is looking at.`
- **scripting**: `Injects the form-filling script into the application page (including the employer's career-site frames) when the user clicks "Autofill this page" or a queued job is opened.`
- **Host permission (aijobtoolkit.com)**: `Talks to the user's own AiJobToolkit account to fetch their profile, answers, résumé and job queue, and to record each application's result.`
- **Content script on all sites (`<all_urls>`)**: `Job applications are hosted on thousands of different employer and ATS domains (Greenhouse, Lever, Workday, iCIMS, company sites, etc.), so the form filler must be able to run on any page the user opens to apply. It does nothing on a page until the user clicks "Autofill this page" or the page belongs to a job from their queue, and it never reads passwords.`

**Remote code**: No, I am not using remote code. (All JavaScript is in the package; the server returns data only.)

**Data usage** — tick these:
- [x] Personally identifiable information (name, email, phone, address from the user's profile, used to fill forms)
- [x] Authentication information (the extension sign-in key for the user's AiJobToolkit account; it never handles site passwords)
- [x] Website content (the text of the job posting the user is viewing, sent to AiJobToolkit for the ATS check and cover letter)
- [ ] Health, financial and payment, personal communications, location, web history, user activity — not collected

Certify all three:
- [x] I do not sell or transfer user data to third parties, outside of the approved use cases
- [x] I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- [x] I do not use or transfer user data to determine creditworthiness or for lending purposes

**Privacy policy URL**: https://aijobtoolkit.com/privacy

> Reviewers check that the policy covers the extension. The current page doesn't mention it yet; add a section like the one below before submitting.

```
Chrome extension (Elite Apply)
The Elite Apply extension connects to your AiJobToolkit account with a sign-in key stored in your browser. It reads your profile, saved answers and résumé from your account to fill job application forms, and sends the text of a job posting you are viewing to AiJobToolkit only when you ask it to check the job or write a cover letter. It reports each application's result (applied, skipped, needs you) to your account. It does not read or store passwords, does not track your browsing, and does not sell or share your data. Sign out in the extension, or revoke the key in Settings → Extension, to disconnect it.
```

## Distribution tab

- Visibility: Public
- Regions: All regions (or just where you sell)
- Pricing: Free (paid features are billed on aijobtoolkit.com)

## After submitting

Review usually takes a few days, longer for broad host access like `<all_urls>`. If it's rejected, the email names the policy; the usual ones for this kind of extension are a vague single purpose, a missing permission justification, or a privacy policy that doesn't mention the extension.
