# InnoFusion 4.0 | Phase 0 findings

**Decision** — Proceed to a small rendering test after approval. Full independent parallax depends on new artwork. The local project contains only Assets/ as project content. There is no app, dependency manifest, configuration or backend. A separate TypeScript team owns the API.

## Sequence audit

183 consecutive files, Assets/ezgif-frame-001.jpg through ezgif-frame-183.jpg, three digits, one-based. No gaps. All decoded with Pillow and passed a JPEG end-marker check. All RGB JPEG, 1920 × 1080 (16:9), opaque. SHA-256 of decoded RGB yielded 149 unique pictures and 34 repeated occurrences. Preserve all 183 timing positions and point duplicates to the first matching file. The ledger below gives exact byte sizes and matches. This check cannot detect every visual defect or near-duplicate.

5,629,933 bytes total (5.37 MiB), 21,694–60,001 bytes each, averaging 30.8 kB. Already heavily compressed for 1080p. Nine distinct first-row luminance quantization patterns indicate varying quantization. Original encoder quality settings are unknown. Check gradients, fog banding, spire edges and temporal shimmer at full scale before another lossy pass. Sampled frames 001, 060, 120 and 183 move from misty hills to a castle between dark slopes with a rising bright moon. A small four-point mark appears at lower right. Confirm provenance and obtain an authorized clean master if needed.

RGBA estimate = 1920 × 1080 × 4 = 8,294,400 bytes (7.91 MiB) per image. All slots would use 1,517,875,200 bytes (1,447.6 MiB), even unique images alone about 1,179 MiB, before surfaces, transient decodes and GPU copies. Suitable for a desktop prototype with bounded decoding. Retain originals, benchmark unchanged JPEG against derivatives. Portrait cover at 390 × 844 sees only ~26% of source width. Review the whole camera move on phone and tablet before approving crops.

## [Figma file](https://www.figma.com/design/D5l4l9YT5jMltOQ9QreaPs/InnoFusion-4.0?node-id=0-1)

Read the single page 0:1 via MCP layer metadata and sampled node styles and text. This was a structural review, without playing the prototype or verifying rendered pixel alignment. Some state frames expose no children. Treat labels as storyboards pending visual QA. The uploaded image, workshops, map code instance 26:1555 and final prototype 38:2574 are references, not routes.

- Loader comes from the brief. Dark base, bat crossing, atmosphere rising, actual readiness counter bottom left, recoverable handoff. No dedicated loader board identified.
- Hero 2:2/5/8/11/14 covers initial, reveal, mid-scroll, exit and hover. 2:17 and 2:20 adapt 1440 × 900 to 1024 × 900 and 390 × 844. Sky and blended landscape sit under typography, navigation and logo. Gold title 6:187 measures 729 × 242 at (383,97), mobile 6:246 about 366 × 121 at (12,94). Recheck alignment against moving footage. Keep registration and exploration separate. The prototype delay and ease are visual guidance only. Scroll controls reveal and reverse.
- Navigation includes Home, About, Tracks, Timeline, Prizes, Sponsors and Team. Confirm targets for the last two given no separate boards. Preserve primary and secondary hover variants from 2:23, add matching focus. Use Menu on narrow layouts with a sharp dialog above a lightly blurred backdrop.
- Hall 9:183–218 moves through darkness, background, heading, full narrative, mid-scroll and exit with tablet and tall 390 × 1650 reading layout. Preserve static reading and continue actions. The book image layer does not establish a rig or isolated pages.
- Magical Disciplines 15:317–352 and workshop 15:357 add six tracks in 3/2/1 columns (391/440/342 px cards in full layouts). AI & ML, Blockchain & Web3, Web & App Dev, AR & VR, Med Tech and Open Innovation are design labels. Stage rows and mirror hover on focus/tap. Confirm Explore destinations.
- Timeline 16:901–941 and 16:946 show intro, path, first, middle, alternating, finale and complete layouts. Five editable slots with upcoming, active, visited and glow treatments. Keep the lavender path as a faint guide with thin gold progress capped by configuration. Names and schedule need approval.
- Chamber of Rewards 23:1368–1383 and 23:1747 add three ranked chests with closed, opening and open states. Use buttons with independently readable reward details. Verify amounts and sponsor terms before publication.
- Grounds 35:1554–1584 covers sealed, unfolding, revealed, mobile endpoints and motion study. Retain ragged paper, central fold, two rollers, illustrative map disclaimer and destination link. Add reverse and closing beats. Validate intermediate tablet layout separately.
- Knowledge and Archives 38:1642–1670 cover all three widths. Library art frames the accordion. 38:1686 includes default, hover and active treatments. Footer groups organizer marks, contacts, social links, previous editions and copyright beneath an ornamental welcome. Verify consent, copy, years and every destination. FAQ answers include placeholders.

Sampled typography includes Cormorant Garamond 72 px chapter headings and 58 px FAQ heading, Inter 15–17 px prose, Cinzel branding and Montserrat labels. Sampled colors include #c2a16e gold, #e8e1f2 pale text, #b7acc9 secondary lavender and #15212a button ink. Test contrast against changing imagery and enlarge tiny 8–10 px annotations where needed.

## Feasibility and release risks

A flattened frame can move only as one plane. A tracked matte can occlude the title but cannot reveal missing sky. Prefer a matched layered handoff at a stable late frame, subject to art approval. For independent motion throughout, require synchronized passes. Additional risks are duplicate-induced pauses, cold seeks, scroll traps, unconfirmed content and licensing. Reports 03 and 04 specify alternatives and acceptance tests.

## Frame ledger

Numbers expand to the filename pattern above. Last column identifies the earliest identical decoded picture.

|Frame|Bytes|First match if repeated|
|---|---:|---|
|001|38897|—|
|002|59941|—|
|003|59984|—|
|004|60001|—|
|005|38881|—|
|006|30127|—|
|007|26449|—|
|008|24594|—|
|009|23280|—|
|010|22508|—|
|011|22149|—|
|012|21694|—|
|013|21808|—|
|014|21759|—|
|015|21759|014|
|016|21980|—|
|017|21990|—|
|018|22176|—|
|019|22214|—|
|020|22214|019|
|021|22448|—|
|022|22478|—|
|023|22662|—|
|024|22706|—|
|025|22706|024|
|026|22945|—|
|027|23036|—|
|028|23229|—|
|029|23056|—|
|030|23056|029|
|031|23260|—|
|032|23370|—|
|033|23510|—|
|034|23575|—|
|035|23575|034|
|036|23725|—|
|037|23881|—|
|038|24059|—|
|039|24080|—|
|040|24080|039|
|041|24418|—|
|042|24554|—|
|043|24664|—|
|044|24739|—|
|045|24739|044|
|046|24700|—|
|047|24689|—|
|048|24710|—|
|049|24819|—|
|050|24819|049|
|051|25056|—|
|052|24931|—|
|053|25221|—|
|054|25395|—|
|055|25395|054|
|056|25626|—|
|057|25688|—|
|058|25860|—|
|059|26093|—|
|060|26093|059|
|061|26400|—|
|062|26450|—|
|063|26819|—|
|064|27014|—|
|065|27014|064|
|066|27113|—|
|067|27019|—|
|068|27152|—|
|069|27240|—|
|070|27240|069|
|071|27689|—|
|072|27840|—|
|073|28144|—|
|074|28188|—|
|075|28188|074|
|076|28425|—|
|077|28547|—|
|078|28679|—|
|079|28661|—|
|080|28661|079|
|081|29138|—|
|082|29254|—|
|083|29585|—|
|084|29608|—|
|085|29608|084|
|086|29875|—|
|087|30027|—|
|088|30071|—|
|089|30215|—|
|090|30215|089|
|091|30495|—|
|092|30670|—|
|093|30781|—|
|094|31005|—|
|095|31005|094|
|096|31237|—|
|097|31392|—|
|098|31597|—|
|099|31748|—|
|100|31748|099|
|101|32167|—|
|102|32269|—|
|103|32506|—|
|104|32733|—|
|105|32733|104|
|106|32973|—|
|107|33077|—|
|108|33217|—|
|109|33429|—|
|110|33429|109|
|111|33573|—|
|112|33509|—|
|113|33489|—|
|114|33677|—|
|115|33677|114|
|116|33628|—|
|117|33753|—|
|118|33847|—|
|119|34003|—|
|120|34003|119|
|121|34159|—|
|122|34181|—|
|123|34292|—|
|124|34363|—|
|125|34363|124|
|126|34566|—|
|127|34569|—|
|128|34677|—|
|129|34701|—|
|130|34701|129|
|131|34835|—|
|132|34842|—|
|133|34912|—|
|134|34976|—|
|135|34976|134|
|136|35085|—|
|137|35123|—|
|138|35116|—|
|139|34845|—|
|140|34845|139|
|141|34965|—|
|142|34908|—|
|143|35005|—|
|144|35040|—|
|145|35040|144|
|146|35160|—|
|147|35175|—|
|148|35252|—|
|149|35311|—|
|150|35311|149|
|151|35413|—|
|152|35406|—|
|153|35435|—|
|154|35520|—|
|155|35520|154|
|156|35599|—|
|157|35596|—|
|158|35679|—|
|159|35683|—|
|160|35683|159|
|161|35773|—|
|162|35787|—|
|163|35819|—|
|164|35853|—|
|165|35853|164|
|166|35877|—|
|167|35915|—|
|168|35973|—|
|169|35969|—|
|170|35969|169|
|171|36070|—|
|172|36076|—|
|173|36099|—|
|174|36121|—|
|175|36121|174|
|176|36223|—|
|177|36218|—|
|178|36235|—|
|179|36243|—|
|180|36243|179|
|181|36394|—|
|182|36389|—|
|183|36385|—|
