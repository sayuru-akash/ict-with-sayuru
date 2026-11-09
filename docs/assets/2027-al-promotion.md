# 2027 A/L ICT enrolment promotion

Updated 9 November 2026 at the owner's request. This replaces the active 20 Day Plan campaign, whose batch is now fully booked.

## Composition

The full automatic dialog retains the site's blue/white design, four-second delay, one-display-per-session rule and persistent reopening control. The new creative uses a large live HTML **2027 / A/L ICT** title, an enrolment-open badge, Sinhala introduction, theory/revision/past-paper chips and Sayuru's existing graduation portrait. The image is shown in a responsive frame; the source files and facial likeness were not changed. No new AI image was generated for this campaign.

The portrait caption shows both qualifications from `SITE.qualifications`: the completed BSc and **(Reading) MSc in IT & Cyber Security (UK)**. Keep the reading status explicit.

Portrait sources: `public/images/sayuru-amarasinghe-480.avif`, `sayuru-amarasinghe-768.avif` and matching WebP fallbacks. These are the existing hero portrait derivatives. Keep the original supplied photographs and earlier generation provenance.

The primary ad opens `AL_2027.registrationUrl` from `src/lib/programmes.ts`, using the existing WhatsApp number with a prepared message beginning “Hi Mr. Sayuru,” and explicitly asking to enrol for 2027. The secondary link opens `/al-ict`. No fee, start date, timetable, seat count or guarantee is included.

## Session and availability

- Current key: `sayuru:2027-al-promotion:v1`.
- Previous key `sayuru:20-day-plan-promotion:v1` does not suppress the new campaign.
- All eight public routes show the current campaign. Authentication and unknown routes remain excluded.
- Defer the timer while another dialog is open, the visitor is editing a field, or the document is hidden.
- Dismissal and manual reopening retain normal dialog focus and keyboard behavior.
- O/L plan details remain readable with **Fully booked / Registration closed**, no registration link and `SoldOut` offer availability.

Real browser captures are saved under `docs/screenshots/2027-al-promotion.png`, `2027-al-promotion-mobile.png` and the refreshed class/detail screenshots. The retired 20 Day Plan promotion screenshot and original generation prompt remain historical assets.

## Verification

On 9 November 2026, lint, type checking, production build and the expanded eight-route SEO check passed. Browser tests confirmed approximately 4.4-second opening across all public routes, session persistence, old-key independence, manual reopening, focus restoration, deferral behind another dialog, matching 2027 WhatsApp targets and working class-details navigation. The closed plan card, modal and page expose no plan registration link. Responsive checks passed at 320, 390, 768 and 1440 pixels with no runtime errors or failed local requests. The WhatsApp destination was intercepted locally for click validation; no message was sent.
