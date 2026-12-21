# Reflections in Studio

**What is installed?** TomBSDF 0.2.1 contains the material controls. The [Infrastructure 0.2.0 base](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/releases/tag/v0.2.0) supplies shared services and Lighting Probes 0.2.6. To use planar and screen-space reflections, install the **Reflections** add-on from that same release. Without it, the settings items can be kept in the scene but the extra rendering passes will not run. [Installation and scene controls](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/blob/main/docs/Reflections-Install.md).

## Choose the source

| What you want | In Studio | On the receiving material |
| --- | --- | --- |
| A mirror, puddle or wet floor, including objects outside the main view | Add **Tom Lighting > Reflections > Planar Reflection Surface**. Place its center on the floor, local +Y toward the viewer. Rotate the item for a wall mirror. | Match `PlanarReflectionGroup` to the item's `PlanarPlaneGroup`. Raise `PlanarReflectionWeight` from 0. |
| Screen reflections on glossy surfaces | Add **Screen Space Reflection Settings** in the same category. Start with an opaque subject visible on screen. | `SSRWeight` starts at 1. No settings item means no SSR. |
| A room's specular environment | Add **Tom Lighting > Probes > Tom Reflection Probe**. Put the center in free space, not inside a wall. Use the size and offset fields to cover the receiver. | Keep `ProbeWeight` at 1. Enable box projection on both the item and material for an interior. |
| Diffuse bounce, not a mirror | Use a **Tom SH Volume** and cover the object with its world bounds. | Inspect a diffuse surface. SH is not another specular reflection tier. |

**Wet street example.** Use `tom/BSDF` on the road. Set both group numbers to 1, raise the receiver weight to 1, cover the road with the surface and start with a white mask. Look for the storefront and its reflected sign. Keep asphalt rough and try a smoother coat. For reflections only in the water film, use `PlanarBaseWeight` 0 and `PlanarCoatWeight` 1 with nonzero coat coverage. Keep the road material unchanged when judging the effect of the source.

## Rainline example

In the [Infrastructure comparison](https://github.com/tomTom1010-IEE/TomRenderInfrastructure#rainline-comparison), the original 0.1.1 base and the optional provider use the **same** TomBSDF 0.2.1 materials and Lighting Probes 0.2.6 assets. At street level, compare the red ring, display case and illuminated sign on the road. SSR restores the visible portions; adding the plane completes more of the ring. The rainy view is illustrative. Use the rain-hidden, same-build switch comparison to judge reflection coverage.

**Keep the asphalt visible.** The [material comparison](https://github.com/tomTom1010-IEE/TomRenderInfrastructure#rainline-comparison) holds the reflection system fixed. The original continuous film had at least 68% coverage even outside the puddles. In the retuned example, keep `Roughness` at 0.65, base and detail normal strengths at 0.85 and 0.08, and `ReflectionIntensity` at 1.7. Change the water layer:

- Set `CoatWeight` to 1. Use about 0.22 on the `CoatMask` outside puddles and 0.95 inside.
- Align `CoatRoughnessMap` to that mask. Use about 0.26 outside and 0.03 inside with `CoatRoughness` at 0.85. Wettest areas should be the smoothest.
- Keep `CoatIOR` at 1.333, use a separate ripple normal, raise `CoatNormalScale` from 0.02 to 0.05 and keep `CoatNormalBaseBlend` at 0. The ripple highlights are part of the material, independent of the falling rain particles.

Both sides of the version comparison use this retuned road and capture preset 1 for the probes and SH volume. These are scene settings, not new material defaults.

**Capture note:** in some Rainline camera angles, SSR produced dark marks on the display case. At 4K with 2x supersampling one camera also showed a dark patch on the road even with SSR off. A native 4K shot at that angle avoided both artifacts. Check a trial frame before exporting a sequence.

## Reading the Reflections category

The order is **selected plane, screen hit, local probe, sky**. Each uses a fraction of the *remaining* reflection according to its weight and confidence. If the plane takes 50% and SSR accepts 50% of what remains, the shares are 50%, 25%, and 25% left for the probe and sky. Zero skips a tier. An intentionally dark probe is still valid. `SkyWeight` controls the last contribution, not the background drawn by the camera.

- `ReflectionsEnabled` defaults to 1. With the provider installed, 0 suppresses environment reflections without switching off direct lights. `ReflectionIntensity` scales the result (0 to 4, default 1).
- `PlanarReflectionMask` uses **R for planar, G for SSR**. White permits both; black permits neither but still allows probes and sky. The base and coat weights affect separate layers. Roughness and normals still come from the material.
- Planar and SSR receivers are `tom/BSDF`, `tom/BSDFCutout` and their Tess variants. Do not look for these controls on transparent glass. The other modern surface entries can still use probe and sky controls.
- Only one plane is selected per camera. Check its orientation, coverage, priority, height and group before increasing intensity. A second surface cannot borrow the first surface's image. Strong distortion near a frame edge can stretch the last visible texel.

## If the floor reflects only sky

On **each probe or SH volume**, try `ProbeCapturePreset = 1`, then toggle `ProbeRefresh` once and let the capture finish. Some Studio scenery uses character layers. Preset 0 excludes these even if the object is a wall. Preset 1 includes them **and characters**. Use 2 with explicit masks if needed. `ProbeSkybox` changes the background of empty rays, not the layers. `ProbeInterval` only changes when requests are made.

The updated Probe entry selects 1 for **new items**. Public 0.1.1 and older cards can still use 0. MaterialEditor Reset returns to the prefab value. Save the scene after changing existing items. A capture made with lights off can be dark even with the correct mask.

## Captures and limitations

SSR uses the current opaque screen image and depth, not an off-screen camera. It cannot recover hidden geometry or trace a transparent layer. It can hit the face behind transparent hair. Use a plane for off-screen content, supported glass or rain; enable rain separately. Reflected glass uses probe lighting, and reflected Feather hair may have hard edges.

Use one supported Screencap version at a time. F11 and the Screencap backend of VideoExport recapture at output quality, not the live interval or budget. SSR uses the actual render source at 128 steps and 100 m. Thickness, masks, weights and planar near/far limits remain authored. The mirror is normally capped at 4K even with a supersampled source. Color plus depth requires the OfflineReShade branch. Builtin and ReShade recording backends, stereo and 360 captures are outside this support scope.
