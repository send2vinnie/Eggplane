# Egg Plane Pavilion

This independent 3D study catalogs 80 Hasegawa Egg Plane product numbers with 91 aircraft views. Eleven twin packs have two selectable aircraft. The carrier with Discovery aboard is one assembled display. The searchable history includes 73 additional catalog entries linked to related aircraft. They have no separate models here. Retailer assortments, third-party bundles and stand-alone figures are excluded.

## Geometry refinement

The current geometry starts with the fitted models in commit b950cbb. A second pass uses the residual part sizes and offsets in the archived `part-comparison.html`. Both that report and `silhouette-gaps.html` describe earlier fits. Their overlap scores predate this pass.

- `work/fit-parts.py` reads the existing alignment study and writes the corrections in `work/refinement.js`. Small adjustments to position and proportions are weighted by view count and prior overlap, with caps on movements and scale. The fit preserves the custom jet cockpit profiles and avoids estimating wing thickness from foreshortened photos.
- `work/main.js` applies the corrections around the existing part anchors before the body fit, decal placement and ground alignment. The pilot and seat follow the cockpit adjustment. The Hughes 500 cabin, boom and rotor changes in `work/rotor.js` use the earlier outline overlays. The Vox variants share the Aura hood adjustment.
- `work/dimensions.csv` compares one assembled representative per measured family. The target is the earlier 3D extent multiplied by the archived kit-to-model ratio. The error is the absolute difference from this target divided by the target. This checks how closely the final assembled meshes follow the fitting inputs. It cannot establish physical accuracy or measure image overlap independently. Some estimated dimensions depend on just one view.

### Jet tail placement

The fighter, naval jet and trainer factories set the tailplane outline, height and angle for each airframe. The Phantom carries its stabilators on the raised spine. The Sabre and MiG-15 mount theirs on the fin. The F-16 and F-2 no longer have the forward tailplane offsets from the first fit.

Run `node work/check-tails.cjs` to check the assembled jet families with separate horizontal stabilizers. Pass codes such as `TH3 TH5 SP350` for individual views. The check uses triangle intersections to verify that each fin meets the body and clears the canopy, and that both stabilizers meet the fuselage or fin and clear the main wings. These tests check attachment and clearance. The photographs provide limited information about the exact mounting angles.

### Rear closures

The Phantom has shorter exhaust ducts and a raised stabilizer fairing. The shared loft builder, split fuselage shells and fighter ducts record their end rings. After fitting, the model closes those rings with triangles sharing the skin vertices. Recessed intakes and exhausts with their own internal walls and back plates keep their depth. The per-view `ends` count in `check-fit.cjs` counts closed rims. Each rim segment is checked for two incident triangles per edge. It does not certify the entire scene as a single printable solid.

### Reproduce the checks

Use Chromium at /usr/bin/chromium or set CHROMIUM to its executable path. The following commands use a temporary directory for the previous source. Run from the repository root with dependencies installed.

    baseline=$(mktemp -d)
    git archive b950cbb work | tar -x -C "$baseline"
    python3 work/fit-parts.py
    node work/check-fit.cjs "$baseline/work" > "$baseline/meshes.jsonl"
    python3 work/score-fit.py < "$baseline/meshes.jsonl" > work/dimensions.csv
    node work/refresh.cjs
    node work/bundle.cjs
    EGG_BASELINE="$baseline/work" node work/report.cjs

Pass edition codes to refresh.cjs to render a subset, for example `node work/refresh.cjs TH1 SP351`. The optional EGG_BASELINE directory supplies the previous renders for all 91 comparisons. Without it, the default report retains the original early TH images. The comparison page includes a measurements table for each family with available data.

## Built pages

For GitHub Pages, run `node work/bundle.cjs --pages` with ImageMagick's `convert` installed. Commit `docs/index.html` together with `docs/pavilion/`. The pavilion loads nearby thumbnails first and retrieves full comparison pictures on demand. Content hashes let unchanged assets keep their URLs across releases. Keep the offline build in `output/` separate. The standalone kit report is published as `docs/comparison.html`.

## Building the pages

Use Node.js 22 or newer and the included lockfile. From the extracted directory run

    npm ci
    node work/bundle.cjs
    node work/report.cjs
    python3 work/package_rev.py
    python3 -m http.server 8080 --directory output

Open http://localhost:8080 or http://localhost:8080/comparison.html. The pavilion requires WebGL 2. Both HTML files embed their own assets. Only the optional external links need internet access. The Python step recreates the release inventory and source archive.

## Model sources and images

The models are original procedural geometry. Model dimensions, camera angles, decals and crew are visually estimated from references. The 68 releases with photos have stronger visual evidence than the eight with box art and four with marking guides. Single views cannot establish the complete shape or hidden details. Pilot figures and printed motifs are interpretations. Separate figures and display bases are omitted.

Hasegawa product photographs and illustrations and Scalemates box references are included for direct comparison only. All marks and images belong to their respective owners. Product links for each view and chronology sources are in catalog.csv and the pavilion. Historical records cite the Japanese たまごひこーき chronology and Scalemates. Product numbers and views need not correspond to distinct molds.

## Editing and rerendering

The geometry and materials are in work/main.js, shared.js and nine aircraft files. The build inserts each factory into the same Three.js scope. The aircraft face negative X and positive Y is up. The pavilion scene is in hall.js. The controls and comparison modes are in controls.js and inspect.js. The TH notes, camera information, supplementary edition data and historic records are in observations.txt, views.json, release-data.txt and legacy.tsv. Each supplementary row contains product code, aircraft name, subtitle, edition, aircraft parameters and evidence notes. Aircraft parameters specify the factory number, yaw, pitch, two normalized reference coordinates, an optional selector label and optional image number. The second aircraft of a pair uses an edition key ending in b.

The archive contains all rendered images. To update one or more studio renders install Chromium and set the executablePath in the Playwright scripts if it differs from /usr/bin/chromium. For example, on Linux run

    WIDTH=650 HEIGHT=416 PREFIX=ex node work/look.cjs fighters,props,jets,naval,special,rotor,boeing,vox,scifi 21:.77:.355:SP373
    node work/detail.cjs SP373
    node work/bundle.cjs
    node work/report.cjs

## Silhouette fit

Every model was compared with its kit photo, box art or marking guide by outline. The kit was cut out of the reference with a background-removal network, the model was rendered as a black silhouette from a searched camera angle, and the two were aligned with a similarity transform before scoring overlap and outline distance. The results, with before and after overlays for all 91 views, are in silhouette-gaps.html and silhouette-gaps.csv.

Two tables in work/main.js hold what the fit changed. FIT gives eight proportion factors per factory: nose, tail, upper half, lower half, body width, span, canopy and fins. morph() applies them piecewise around the centre of the largest body mesh after the factory builds the aircraft, so skins, joints and decals stay closed while wheels, heads and other small parts and the rotor heads tagged userData.rigid move without being squashed. KNOB holds named shape settings that a factory reads with K(name, default), such as the rotor pose, launcher length and boom tilt of the Hughes helicopters and the gondola position of the P-38. A key such as 23/SP386 applies to one edition and overrides the factory key 23. Delete an entry to restore the original shape.

## Part fit

After the outline fit, each reference was cut into parts: canopy, air intakes, wings, tail wings, fins, exhaust nozzles and engine pods, plus the back line between canopy and fin. A segmentation network cut each part out of the photo, prompted by where the aligned model puts that part. The cut-outs were screened with size and placement rules, and doubtful ones were removed after a visual check, leaving 300 part cut-outs on 112 references. Each model part was compared with its kit part by overlap in the photo and by position, length and height in model units on the centre plane. A fitter then adjusted named part settings to raise part overlap and whole-outline overlap together. Marked notes on TH1, TH2, TH15, TH16, TH17, TH18, TH21 and TH24 took precedence where the fit disagreed. part-comparison.html shows before and after overlays, kit-versus-model numbers and the kit's target proportions for every aircraft. Mean part overlap went from 0.57 to 0.64.

The part settings are also in KNOB. For any factory, canopyX, canopyY, canopyL, canopyH and canopyS shift a canopy and scale its length, height and span; fin, wing, htail, canard, nozzle, intake and engine take the same suffixes. Some factories read their own names, such as bow, stern, beam, peak, rise and aft for the F-15 family canopy, inX, inY, inRake, inH and inW for its intakes, cx, cl, cy, ch, cw, back, backX and backY for the F-22 and Su-33 canopy and spine, inS, noseX and lipT for the F-86 and MiG-15 nose intake, and domeH, capV and sharp for the SR-71 hood and chine. Pilots, seats and instrument shrouds follow their canopy.

For the cockpit views, run detail.cjs with no arguments to render missing files or pass the edition codes to replace existing ones. The source retains first-version images for TH1 through TH28. The static comparison page pairs those with the revised models and primary references. To run the browser checks, keep the local server on port 8080 and run node work/verify.cjs, node work/extended.cjs and node work/reportcheck.cjs. The browser tests write screenshots into work.

## Joints

After the part fit, every view was scanned for pieces that no longer touch the airframe. The scan joins all meshes that touch or overlap and lists any group left apart. The first scan found 306 such groups across the 91 views, and it now finds none. Most were closed in the factories, for example the Su-33 engine fairing now reaches the fitted nozzles and a raised canopy grows taller from its sill instead of lifting off it. Small add-ons that ride on a skin the fit can move, such as seats, panels, gear legs and doors, stripes, walk lines and decals, are marked with onto(object, direction, mode, embed, reach). After the morph, settle() in work/main.js seats them along that direction. Mode move shifts the piece until its first point touches, stretch extends its leading end onto the surface, and drape first splits a decal finely and then lays every vertex on the skin. Test points cover every face, so a long or wide piece cannot pass through a bump between its corners. Set SETTLE_OFF to true in work/main.js to compare the models without this step.

## Glue, markings and ground contact

After settle(), glue() in work/main.js stretches the root of each separate part (intake, wing, canard, fin, tailplane, nozzle, canopy, engine pod, store) along its mounting direction until it sinks into the surface it belongs on, so no joint shows a slit. Set GLUE_OFF to true to compare the models without it. Markings that the kit paints onto a part are drawn into that part's own texture with paintOn(), and printed decals are thin transparent films laid on the skin, so neither can stand off the skin or flicker through it. Every model is built standing on the plinth at y = -1.36. groundTag() marks the parts that touch the plinth as built, and after the fit ground() levels those contacts again (under one degree of pitch) and sets the model back down, so every tyre, skid and stand touches the plinth. All 91 views were then checked by eye from six sides on a shadowed floor, with close-ups of every suspect part.

## Canopy backs

On the F-22 (factory 17) and the Su-33 and J-15 (factory 21) the part fit moved the canopy forward and lowered the spine, which left the back of the glass open. In work/naval.js the hull behind the cockpit is now raised into a turtle deck: from the seat back to the end of the glass the spine is lifted to the canopy sill line and hoods the tip of the glass, and behind the glass it falls away along a smooth curve into the original spine. The sill rails dip into the deck over the last bay and only the front arch of the frame is kept. The hull is lofted with finer rings for this (hull() in work/shared.js takes the ring count and the rings per unit length as optional arguments). Because the deck changes the hull's bounding box, the mesh keeps the box it was fitted with in userData.morphBox, which morphPrep() in work/main.js uses, so the fitted proportions do not move. On the propeller models (work/props.js) the fuselage grid is packed three times closer over the cockpit, so the coaming lip where the tub is set down no longer shows a saw-tooth edge through the glass; the skin keeps the morph frame of the old even grid in the same way.

## Guest exhibit

[Open Yamato](https://send2vinnie.github.io/Eggplane/#yamato) to inspect the egg-shaped space battleship. Its bridge view and six-view design sheet are available through **Compare design**. The model uses the supplied [perspective study](https://chatgpt.com/s/m_6b27deaa7bdc8191b8255c34be8b43f5) and [orthographic views](https://chatgpt.com/s/m_6b27de2814448191a4a947a7ec731d7c). It is a separate concept exhibit outside the Hasegawa release catalog.

Run `node work/refresh.cjs YMT` to regenerate the previews and `node work/export-yamato.cjs Yamato.glb` to export the ship with embedded textures. After bundling and serving the pavilion locally on port 8080, run `node work/ytest.cjs` to test the direct link, comparison, mobile search and navigation.

### Guest aircraft

[The F-35](https://send2vinnie.github.io/Eggplane/#f-35) and [DARKSTAR](https://send2vinnie.github.io/Eggplane/#darkstar) are based on supplied concept drawings. **Inspect model** pairs the interactive aircraft with a side render. Use **Cockpit** for a close view of the pilot. Run `node work/refresh.cjs F35 DST` before bundling after changes to `work/stealth.js`.
