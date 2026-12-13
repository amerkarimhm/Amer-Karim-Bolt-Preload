# Amer Karim — Bolt Preload (شد المسمار وعزم الربط)

An Arabic machine-design page: the tightening torque a wanted preload needs, the preload a given torque produces, and the tensile stress that preload puts on the bolt's own thread section. Threads and Tapping covers the thread's geometry; this page is what tightening that thread does to the bolt.

Live page: https://amerkarimhm.github.io/Amer-Karim-Bolt-Preload/

## What it does

**Card 1 — torque from preload.** With nut factor K, wanted preload F and nominal diameter d,

    T = K F d

20 kN on an M20 with K = 0.2 needs 80 N·m, and about half of that torque is lost to friction under the head.

**Card 2 — preload from torque.** Turned round,

    F = T / (K d)

and 80 N·m on the same bolt returns 20 kN, which the suite asserts as a round trip.

**Card 3 — the stress that preload gives.** The bolt is stressed on its thread section, not on the nominal diameter:

    A_t = (π/4)(d − 0.9382 p)² ,  σ = F / A_t

For M20 coarse, d − 0.9382 × 2.5 is 17.6545 mm, so A_t = 244.79 mm² and 20 kN is 81.7 MPa. A finer pitch of 1.5 mm gives a larger area and a lower stress, which the page shows.

## Refusals (all in Arabic)

- A nut factor of zero or less, or above 0.5.
- A preload, torque, diameter, pitch or stress of zero or less.
- A pitch so coarse that the thread section disappears.
- Anything that is not a number.

## Limits

- A single bolt tightened dry, with the nut factor as an input. K covers the thread and head friction together and really runs from about 0.12 lubricated to 0.3 dry, so the preload a torque gives is only as good as that guess.
- No torque wrench scatter, no relaxation and no embedment: a real joint loses preload in the first hours, and the page does not model that.
- No joint stiffness and no external load. A preloaded bolt under an external load shares it with the members, and the page does not do that split.
- The stress is the axial one only. A tightened bolt also carries torsion from the thread, and a real check adds it.
- No proof load, no yield check and no class 8.8 or 10.9 table: the page reports the stress, not whether the bolt survives it.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.