# Goblin v0.2.1.88 — Quest Navigation
Baseline: Goblin_v0.2.1.87_Regression_Candidate(1).zip
ZIP SHA-256: 8d1cc7963b6abb7a0a75284b37ba076095f5be6b22d71ecfd4cbb667831d1d0f
Source SHA-256: 4c2ba1bdc12d8437d7d5f5a27235861a30a8bf6d8c93790241fc64a00774e084
Story donor: v0.2.1.79 Echoes of the Seal, isolated chapter block.
Changes: VR Sage home, Game menu, save-slot confirmation, quest journal, compass, local minimap and timed dialogue. Existing wolf/spider GLBs retained byte-for-byte.
Tests: Node syntax for both scripts, import map JSON, archive CRC and asset equality. No browser or headset runtime verification; 72 FPS unmeasured.
Deployment: back up current files and saves; upload index.html and assets/ preserving paths; README optional. No GitHub writes or paid calls.

# v0.2.1.87 — Regression candidate

Static release audit of v0.2.1.86. No gameplay changes in this packaging pass.

PASS: source archive CRC; Node module syntax; both local GLB references present; GLB headers and JSON parse; wolf 33 joints and seven clips; spider 38 joints and no baked clips (procedural motion).
BLOCKED: browser runtime verification because the required jsDelivr Three.js dependency cannot be resolved in this environment. Physical Quest 2 testing not performed. Stable 72 FPS, Astra arm poses, weapon contact, enemy behavior and save compatibility are not certified. Priority 08 remains a partial material overhaul, not a full geometry/animation replacement.

Deployment: back up existing deployment and saves; upload index.html and assets/ together to the same relative locations. Test startup, VR entry, locomotion and turning, Astra idle/bow/sword/magic, wolf gait and attack, spider gait, slime attacks, collision, save/reload and frame rate. Do not treat this candidate as a final verified release. No paid generation or GitHub commits.

---

# Goblin v0.2.1.79 — Arm IK and VR stabilization pass
Baseline: Goblin_v0.2.1.78_Fantasy_Bestiary_Preview.zip (v0.2.1.77 manual lineage).
Deploy index.html and assets/ together, preserving relative paths. Back up existing deployment and saves. No GitHub changes made.

Changes: bounded two-link Astra arm IK with outward elbow pole and wrist bind orientation; reduced bow/magic reach; personal-space movement before final idle/social IK; nearest-first recovered creature loading, tier-dependent admission cap, distance-based skeletal update throttling, mesh frustum culling; distant procedural gait throttling; slime travel stops short of victim and stronger squash/stretch; enemy approach spacing.

Verification: Node module syntax check and ZIP integrity check. No browser or physical Quest 2 runtime test. Existing active models are not forcibly evicted when tier changes. Wolf animation clips remain bundled but semantic gameplay mapping is not verified or implemented. Spider animation remains procedural. Full bestiary, detailed Astra weapon animation, combat AI, and stable 72 FPS are not certified complete. This is a partial stabilization build, not the final all-priorities release. No paid generation used.

## v0.2.1.80
Priority 02: candidate idle, walk and fast gait clips mapped from recovered canine presets using motion statistics, not visually confirmed. Rotation-only clips preserve game-authoritative translation and scale; crossfade and throttled mixer elapsed time; procedural neck/jaw strike overlay. All seven clips retained. Node syntax checked; no runtime/headset verification. Other outstanding priorities remain.


Priority 03: revised gel hop, windup, landing, volume-preserving squash, standoff and single-hit landing. Headset testing pending.

## v0.2.1.82 — Priority 04
Bounded obstacle-aware planar separation for nearby enemies, player and Astra; enemy pairs share displacement. Preserves prior assets. Static syntax check passed; headset and combat contact testing pending. Collision uses approximate radii, not animated mesh physics.

## v0.2.1.83 — Priority 05
Refined bounded arm reach, bow grip offset and nocking, release timing, spell-specific arm poses and sword sweep. Prevented melee from interrupting active bow release. Static syntax validation only; no visual, hit-rate or headset verification. Existing assets unchanged.


## v0.2.1.84 — Tactical combat
Target hysteresis, ally formation, ranged spacing, obstacle-aware dodge and Stay-mode positioning. Static syntax only; runtime/headset tests pending.


## v0.2.1.85 Priority 07
Spider: alternating tetrapod gait, joint-specific flexion, mandible and abdomen attack poses, distinct cave/ironback materials. Original rig retained. Syntax checked; visual foot planting and Quest performance not verified.

## v0.2.1.86 Priority 08 (partial)
Added 21 family-specific material profiles and eight shared procedural texture styles for existing creature geometry. No extra meshes or draw calls introduced by this pass. Recovered wolf/spider assets and prior combat code retained. This is a surface pass, not a full model or animation replacement for the remaining bestiary. Node syntax and archive integrity checked; runtime and headset not tested. No paid generation or commits.
