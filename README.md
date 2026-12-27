# TomBSDF | KK · Unity 5.6 Beta 1

**Koikatu / CharaStudio, Windows D3D11, Unity 5.6.2f1.** For Koikatsu Sunshine, use [the KKS branch](https://github.com/tomTom1010-IEE/TomBSDF/tree/main). Do not mix KK and KKS files.

[Download TomBSDF for KK](https://github.com/tomTom1010-IEE/TomBSDF/releases/tag/unity-5.6-beta.1) · [中文说明](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/blob/unity-5.6-beta.1/Source/TomKK56/INSTALL.zh-CN.md) · [Setup guide](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/blob/unity-5.6-beta.1/Source/TomKK56/INSTALL.md)

Matching Beta 1 releases: [Infrastructure](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/releases/tag/unity-5.6-beta.1) · [TomBSDF](https://github.com/tomTom1010-IEE/TomBSDF/releases/tag/unity-5.6-beta.1) · [TomX](https://github.com/tomTom1010-IEE/TomshadersX/releases/tag/unity-5.6-beta.1). Choose the named release ZIP, not GitHub's source code archive. The `-lab` suffix on the zipmods is intentional; these are the tested files.

Eleven material entries for KK. Use the opaque, cutout or tessellated BSDF surfaces for planar, screen-space, local-probe and sky reflections. Also includes premultiplied transparency, glass, rectangular area lighting and legacy materials.

## Use in CharaStudio

1. Install the matching **Infrastructure** ZIP (including Lighting Probes). Copy the `mods` folder from this repository's release ZIP to the KK root. The BSDF ZIP contains one intact zipmod, no runtime DLLs.
2. In MaterialEditor choose `tom/BSDF` on the intended receiver. Check metalness and roughness before judging reflections.
3. Add **Tom Lighting > Reflections > Planar Reflection Surface**, align local +Y and match the plane and material group. Set `PlanarReflectionWeight` above zero. Add **Screen Space Reflection Settings** for on-screen hits.
4. The unused share falls back to probes, then the sky. Mask red controls planar coverage, green controls SSR. Control a water film separately from the underlying roughness and normals. A new surface does not automatically get a mirror.

One plane per camera. Transparent objects without their own opaque depth are not independent SSR hits. A sky binding is required for the explicit-sky adapter. The KK forward fog setting can obscure distant geometry.

## Source

- [Shader, MaterialEditor definitions and Studio item](Assets/Mods/TomBSDF/)
- [Legacy shader inputs](Source/TomKK56/Build/Legacy/) and [required physical tables](Source/TomKK56/Inputs/LUT/)
- [KK build instructions](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/blob/unity-5.6-beta.1/BUILD.md) and [runtime sources](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/tree/unity-5.6-beta.1/Source/TomKK56/Runtime/BSDF/)

[AGPL-3.0 project license](LICENSE). Preserve the [BSDF module MIT notice](LICENSES/TomBSDF-module.txt) and [LTC notice](LICENSES/LTC-LICENSE.txt). Rectangle lighting uses *Real-Time Polygonal-Light Shading with Linearly Transformed Cosines*, Heitz, Dupuy, Hill and Neubelt, SIGGRAPH 2016.
