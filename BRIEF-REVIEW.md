# Hill & Haven website review

## Priorities and implementation

1. **Make the first conversation easy.** The old introduction named broad sectors and gave little indication of the work a technical company could commission. The homepage now identifies buyers and audiences, explains Alyssa’s policy background, and links directly to contact and selected work. The former seasonal sales route leads to Build Your Engagement. Visitors can compare three ways to work together and share their priorities before entering contact information. The short contact form remains available.
2. **Show how the firm can help.** Six illustrated service cards retain the original grid. Business development has its own card alongside the five core offerings. Industry examples describe potential assignments, without suggesting previous contracts. The About section uses the qualifications supplied in the brief.
3. **Make portfolio evidence useful.** The former image stack lacked project context. Each piece now has a challenge, approach, format, industry and full-size asset. The write-ups are editorial interpretations of the visible work. The original portfolio gallery remains in the repository outside the public routes. The seasonal package builder has been replaced.
4. **Improve access and discovery.** The site retains the React, Vite and Netlify setup. The logo returns home. Links to the existing Insights anchor still work. Shared navigation, a keyboard skip link, contact form feedback, smaller previews and static article metadata support referrals and mobile visits.

## Before publishing

- Confirm each project’s provenance, publishing rights and description. No named clients, testimonials or performance figures were supplied. The selected images are attributed to Alyssa’s portfolio. Identify any self-initiated concepts before publishing. Add a mining, industrial or engineering project with permission when available.
- Check the Instagram handle ending in .jsx, the external RealClear Energy article link and the founder’s current degree status. The inactive gallery still has placeholder YouTube IDs.
- Confirm the Netlify deployment detects hill-haven-contact and routes notifications to the right inbox. Test both the short form and the guided inquiry after deployment. Confirm receipt of all qualification fields. Browser checks covered validation and simulated responses only.
- No analytics property or tracking preferences were supplied. A useful first measurement would compare contact link clicks with confirmed submissions. Keep names, addresses and message contents out of analytics.

## Adding a project

Edit the projects list in src/Portfolio/SelectedWork.jsx. Set concept to true for a concept, or set client to an approved name for commissioned work. Include results only when documented. Use media.src for a full image, PDF or website, media.poster for its preview and media.label for the link text. For motion work use media.type set to video, a poster, a video file and a captions track when applicable. Describe the visual in media.alt. Portrait and landscape previews fit without cropping.
