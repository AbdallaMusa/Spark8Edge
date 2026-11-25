# Spark8Edge sitemap and visitor journeys

| Location | Page job | Next step |
| --- | --- | --- |
| `/` | Identify learner, organisation and partner paths before the first photo; lead with partnerships. | Explore the right offer. |
| `/training` | Check the focus, which programme details to confirm, how to enquire, and common questions. | Ask about suitability and availability on WhatsApp. |
| `/find-talent` | Choose between preparing a brief and sharing an existing one; understand how matching works. | Use the brief guide or share the draft on WhatsApp. |
| `/partnerships` | Browse ways to help, with a clearly labelled example and an outline of what happens after the first message. | Propose a contribution on WhatsApp. |
| `/about-us` | Explain the purpose and stage of Spark8Edge. | Explore an offer or use Contact. |
| `/contact` | Route learners, organisations and partners to distinct drafts; offer email and phone for general enquiries. | Edit and send a message or use email/phone. |
| `/guides/creative-project-brief` | Help an organisation write its brief before enquiring. | Download the template or share a brief. |
| `/site-map` | Show the complete visitor directory from the footer. | Jump to a page. This utility is noindex, not in the XML sitemap. |

## References and what to adapt

- [ADMI’s Video Production course](https://admi.africa/courses/video-production-certificate) breaks course information into navigable sections and separates programme detail, common questions and admissions steps. With one offer and no approved intake details, Spark8Edge uses a single Training page and an enquiry path. No enrolment form, course catalogue, published fees or certification claim are implied.
- [Generation Kenya’s employer journey](https://kenya.generation.org/employers/) sets expectations with clearly named stages; [BlueAvo](https://www.blueavo.com/) separates the organisation seeking creative work from the creative seeking opportunity. Spark8Edge instead gives a project buyer two starts (brief ready / brief not yet written), followed by brief → fit → decision. No directory or availability guarantee.
- [Sanara at Baraza Media Lab](https://barazalab.com/programs/sanara/) explains the distinct roles contributors play in creative skilling. Spark8Edge turns this into things a potential partner can offer today: space or learner access, a real brief, or feedback. No consortium, impact figures or active partners claimed.

## URL migration, privacy and rollout

Permanent redirects: `/youth-hub` → `/training`; `/organization` → `/find-talent`. Keep the legacy fragment targets `#application-form` and `#consultation-form` on the new destination contact bands. Check old backlinks and analytics before release; keep the redirects, use only canonical URLs in nav and sitemap, and submit `/sitemap.xml` in Search Console after promotion. A preview must be `noindex` (the Vercel preview setting also sets the HTTP header).

Keep the navy `#13243e`, gold `#efba58` and warm paper `#fffefa`. Preserve the accessible logo reveal and the public-image metadata checks; no new images were needed. Keep illustrations distinct from client work. Confirm programme details, current public offers and the monitored WhatsApp number with the owner before production promotion.

For first-click QA, ask a learner to find out what training costs, an organisation to prepare a brief without one, and a potential partner to see whether they can offer a room. Measure qualified WhatsApp conversations by requested topic after release, not raw button clicks alone.
