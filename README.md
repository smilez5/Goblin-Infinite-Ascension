# Goblin v0.2.1.55 — Local Environment Assets
Deploy index.html and the entire assets directory together, preserving paths. Serve over HTTPS for WebXR. Eight original environment GLBs load from local relative paths only. Astra original GLB is included for future rig integration; current animated procedural Astra remains active. Existing cave shell remains as gap seal and collision fallback. Existing geometry simplification, texture resizing, instancing, LOD, terrain anchoring and smooth turning are retained. Three.js and older enemy models still use external sources. No headset or visual runtime verification performed. All nine GLBs validated for header, length and embedded resources; hashes in environment-assets.json. Existing 12 logic assertions and JS syntax check passed. No new fal credits or commits.

## v0.2.1.56 Cave reconstruction
Overlapping local rock wall panels, rear wall coverage, ceiling rock panels, and corrected arch orientation based on GLB vertex projections. Existing shell and collision retained as safeguards. Headset rendering and passage clearance not yet tested.

## v0.2.1.57 Forest reconstruction
Grades rendered terrain around existing trunk sites before understory placement; shared terrain height remains authoritative for movement. Adds clustered local fal fern and mushroom placements via existing replacement batches, with trail and trunk clearance. Deeper tree base embed. Legacy fallback tree meshes retain original placement if GLB loading fails. No headset visual or performance test.

## v0.2.1.58 Living environment
Adds rooted mushroom motion, stronger differentiated tree and fern wind, guarded instancing shader, emissive breathing on actual local crystal materials, forest-only spores, and subtle forest fog and light variation. Existing adaptive particle budgets and cave dust retained. Fog is global, not volumetric. Shader compilation and headset performance not verified.


## v0.2.1.59 Quest VR performance
More aggressive far mesh simplification, conservative shared instance bounds, lower fern/mushroom texture caps, tree silhouette fallback, asset installation yields and once-per-second render diagnostics (`window.goblinRenderStats`). No headset benchmark performed.

## v0.2.1.60 Consolidated environment release
Final static integration pass: explicit status for every environment asset, loader-wide failure reporting, compatible AbortController timeout covering response body, GLB version and length checks before parsing. All nine local GLBs checked for embedded resources. Existing cave shell and collision safeguards retained; no browser or headset runtime test was possible. Astra remains packaged but not active. Deploy all files, not just index.html. Existing enemy models and Three.js may still require network access.

## v0.2.1.61 — Astra initial skeletal rig
16-bone skin with normalized heuristic weights, local rigged GLB, runtime walk and aiming pose bridge, procedural fallback. Original model retained. No visual or headset validation; bow is fused into mesh and weights need refinement.

## v0.2.1.62 — Astra anatomical refinement
Restricts cross-body skin influences in limbs, rigid head and selected bow extremity weights, bounded joint poses and compensating ankle rotation. Bow remains fused; heuristic masks and deformation require visual validation. No headset test.

## 0.2.1.63 — Locomotion
Distance-driven gait, speed-dependent stride, eased idle transitions, bounded turning, counter-swing and subtle body lift. No foot IK or physical headset validation.

## v0.2.1.64 Archery
Adds nocked arrow preview, hand-origin projectiles, draw/release poses and obstruction/dead-target cancellation. Fused bow remains; no finger IK or headset validation.

## v0.2.1.65
Automatic close-range sword switching, waist carry, timed single-hit alternating swings. Fused bow remains visible. No live VR validation.

## v0.2.1.66
Dedicated timed Starfire Bolt, Astral Mend and Arcane Burst casting, MP costs, cooldowns, skeletal poses and reusable aura effects. Shield not enabled pending companion damage integration. Static checks only; headset validation pending.


## v0.2.1.67
Astra HP, proximity-based enemy targeting, melee/slime/projectile damage, shield, retreat, recovery and sidestep. Dungeon hazards remain player-specific. Runtime/headset not tested.


## v0.2.1.68 Astra consolidated
Frame-rate independent skeletal pose smoothing, downed pose, canceled attack cleanup, retreat mana and cooldown recovery. Existing local assets retained. Static verification only; headset testing pending.
