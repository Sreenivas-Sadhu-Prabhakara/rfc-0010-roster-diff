# Roster Change Desk

Compare two editable site/contact rosters, show added/removed/contact-changed/unchanged entries and flag ambiguous duplicate site keys; include historical RFC 10 and successor presets using names and institutions only.

**Intended website:** [Open utility](https://sreenivas-sadhu-prabhakara.github.io/rfc-0010-roster-diff/) · [Source repository](https://github.com/Sreenivas-Sadhu-Prabhakara/rfc-0010-roster-diff)

Publication and live checks are handled by the daily runner; this build does not claim a live deployment.

## Community benefit

Catch added sites, removed sites and changed contacts before preparing a community distribution list. Audience: Volunteer coordinators, newsletter editors and Internet-history learners.

## Run and test

From this directory run `python3 -m http.server 8000`, then open `http://localhost:8000`.
ES modules need a local HTTP server; opening index.html directly as a file is unsupported.
No dependencies or build step. Run `node --test` with Node 22 or newer.
All assets use relative URLs for GitHub Pages. `.nojekyll` enables direct static serving.

After loading, all interactions and text exports work offline in the open tab. No service worker is installed, so offline reload is not promised. External reference links need a connection. Inputs stay in memory; download results before closing or refreshing. No tracking, persistence, uploads, messages or external runtime requests.

## Evidence and boundaries

[Official RFC 10](https://www.rfc-editor.org/rfc/rfc10.txt) · [Metadata](https://www.rfc-editor.org/info/rfc10) · [Errata](https://www.rfc-editor.org/errata_search.php?rfc=10).

RFC 10 DISTRIBUTION: one copy to each listed contact and local reproduction; ADDRESSES requests corrections. Official metadata: obsoleted by RFC 16, updated by RFCs 24, 27, 30. Relevant successor distribution sections reviewed.

Modern comparison tool, not a live mailing service or historical address directory. User-supplied stable site keys are matched case-insensitively; contact spelling changes are reported without assuming identity. RFC 16 preset explicitly combines RFC 10 roster with its MIT addition because RFC 16 is not a full replacement list. RFC 24 UCSB normalization explained despite ECSB in its distribution line (address block says UCSB). RFC 27 distribution SDS is normalized to SDC, supported by its address heading. Distinguish site additions from renamed contacts; no phone/address reuse or messages sent. Snapshot dates preserved, custom data unverified. No modern RFC submission guidance.

Modern comparison rules: site keys match without regard to letter case; repeated spaces in contact names are normalized, while spelling and capitalization changes are reported. One contact entry per key. No fuzzy identity matching or messages. Historical presets are not current contacts. RFC 16 is explicitly derived from RFC 10 plus MIT. RFC 24 ECSB and RFC 27 SDS are normalized to UCSB and SDC using their address blocks; spelling differences do not prove personnel changes.

Official status: UNKNOWN · Legacy stream. UNKNOWN is distinct from HISTORIC. RFC 10 is obsoleted by RFC 16 and updated by RFCs 24, 27 and 30. It is not current submission guidance. Obsoleted by [RFC 16](https://www.rfc-editor.org/rfc/rfc16.txt); updated by [RFC 24](https://www.rfc-editor.org/rfc/rfc24.txt), [RFC 27](https://www.rfc-editor.org/rfc/rfc27.txt), and [RFC 30](https://www.rfc-editor.org/rfc/rfc30.txt). Relevant successor texts were reviewed for context; their historical rosters are not current contact information.

Full cached text including complete address list read. Official status UNKNOWN is not HISTORIC; RFC 10 is superseded, not current submission guidance. Historical names and institution labels are snapshots, not current contacts. Successor spelling inconsistencies are documented, not silently treated as verified identity. Authority Lens labels are user judgments and do not verify claims. Roster matching uses explicit stable site keys, not fuzzy identity inference; no contacts are messaged.

Reviewed at 2026-12-18T23:32:51.583980+00:00. Official errata search returned no matching entries. Original source SHA-256: `3fd9694cf3fba6f2576b17b4945605215a2fda4b7319d6c1ac60de555e4e4220`.

## Example and teaching

RFC 10 → the derived RFC 16 snapshot adds MIT and retains nine sites. RFC 10 → RFC 30 grows from nine to fourteen sites; changes to contact text are shown separately. The tool uses names and institutions, never historical phone numbers or street addresses.

Compare RFC 10 with RFC 30. Change a contact name without changing the site key, then change the key too. Why does the second edit look like a removed site and an added site? Finally duplicate a key and inspect the warning.

See [PROMOTION.md](./PROMOTION.md) for original share copy and a teaching exercise.

## Accessibility and contributions

Native labeled controls, keyboard navigation, visible focus indicators, text results alongside decorative visuals, and responsive layouts. Report issues with the input, expected behavior and source section. User text is inserted as text, never executed as HTML.

## Publication

The daily runner runs the tests before repository and GitHub Pages publication. `ci/test.yml` is an inactive optional Actions template; no `.github/workflows` file is shipped with the current credential.

Original code is MIT licensed. Referenced RFCs retain their own notices. This independent project is not affiliated with the RFC Editor or IETF.
