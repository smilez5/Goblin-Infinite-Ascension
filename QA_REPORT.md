# v0.2.1.87 — Regression candidate

Static release audit of v0.2.1.86. No gameplay changes in this packaging pass.

PASS: source archive CRC; Node module syntax; both local GLB references present; GLB headers and JSON parse; wolf 33 joints and seven clips; spider 38 joints and no baked clips (procedural motion).
BLOCKED: browser runtime verification because the required jsDelivr Three.js dependency cannot be resolved in this environment. Physical Quest 2 testing not performed. Stable 72 FPS, Astra arm poses, weapon contact, enemy behavior and save compatibility are not certified. Priority 08 remains a partial material overhaul, not a full geometry/animation replacement.

Deployment: back up existing deployment and saves; upload index.html and assets/ together to the same relative locations. Test startup, VR entry, locomotion and turning, Astra idle/bow/sword/magic, wolf gait and attack, spider gait, slime attacks, collision, save/reload and frame rate. Do not treat this candidate as a final verified release. No paid generation or GitHub commits.
