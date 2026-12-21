# Tom BSDF

Physically based hard-surface shaders for Koikatsu Sunshine and Unity 2019.4 Built-in Forward.

**[Interactive showcase](https://tomtom1010-iee.github.io/TomBSDF/)** · [User manual](https://tomtom1010-iee.github.io/TomBSDF/UserManual.html) · [Parameter reference](https://tomtom1010-iee.github.io/TomBSDF/Reference.html) · [Source and build guide](Assets/Mods/TomShadersBSDF/Documents/Build-Guide.md)

[![Rainline storefront with a wet asphalt reflection in KKS Studio](docs/rainline/street.webp)](https://tomtom1010-iee.github.io/TomBSDF/#reflections)

**New:** [Compare Rainline](https://tomtom1010-iee.github.io/TomBSDF/#reflections) · [Browse the 52 material renders](https://tomtom1010-iee.github.io/TomBSDF/Gallery.html) · [Download the shader and offline showcase](https://github.com/tomTom1010-IEE/TomBSDF/releases/tag/v0.2.1-infra.2)

**For agents and source readers:** start with the self-contained
[RenderDocs](Assets/Mods/TomShadersBSDF/Documents/RenderDocs/README.md) for pipeline ownership,
material contracts, compatibility limits and a read-only source/manifest audit.
New environment: [Blender-to-Unity-to-Studio setup](Assets/Mods/TomShadersBSDF/Documents/RenderDocs/EnvironmentSetup.md).
The [standalone setup skill](https://github.com/tomTom1010-IEE/TomBSDF/releases/tag/scene-pipeline-setup-20261027)
is a separate documentation download, not a shader update.

52 actual Unity GPU renders in 13 comparisons. Every subject uses the same standard UV sphere and fixed exposure. No per-image brightening or generated illustrations. Full-size images and recorded material settings are available in the showcase.

Seven modern entries cover opaque / cutout surfaces, premultiplied Alpha, Back/Front transparency, independent finite glass and two separate Tess displacement variants. Shared features include compensated GGX / Smith, EON diffuse, anisotropy, Probe / SH, AO, detail normals, specular AA, layered coat / absorption, thin film, POM local shadows and statistical Glints on supported entries.

## Reflections in Studio

**Mirror or wet road:** bind a Planar Reflection Surface to an opaque or cutout BSDF with the same group and a positive `PlanarReflectionWeight`. **Other glossy surfaces:** add Screen Space Reflection Settings. Unused coverage continues to a local probe, then sky. SH volumes light diffuse surfaces; they do not supply a mirror image.

The material interface is in 0.2.1. The additional render passes need the **Reflections add-on from Infrastructure 0.2.0**, not just the two public zipmods. Without it, use normal probes and sky. Existing scenes do not opt into a new mirror.

[![Reflection fallback: planar, screen space, local probes and sky share each pixel's reflection](docs/diagrams/TomBSDF-Reflection-Flowchart.en.svg)](https://tomtom1010-iee.github.io/TomBSDF/#architecture)

**Reflection flowchart:** [English SVG](docs/diagrams/TomBSDF-Reflection-Flowchart.en.svg) · [Chinese SVG](docs/diagrams/TomBSDF-Reflection-Flowchart.zh-CN.svg) · [Dark version on the showcase](https://tomtom1010-iee.github.io/TomBSDF/#architecture)

[Scene setup and troubleshooting](Tools/Showcase/Reflections.md) · [Reflections parameters](https://tomtom1010-iee.github.io/TomBSDF/Reference.html#reflections) · [Offline manual](docs/TomBSDF-UserManual.en.md) · [Rainline example](Tools/Showcase/Reflections.md#rainline-example)

## Use and Scope

- Install [TomRenderInfrastructure KKS 0.2.0](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/releases/tag/v0.2.0) first, then [TomBSDF 0.2.1](https://github.com/tomTom1010-IEE/TomBSDF/releases/tag/v0.2.1-infra.2). The base includes Lighting Probes 0.2.6. Remove the superseded same-GUID probe zipmod before upgrading. Install the separate Reflections ZIP for planar and SSR. Existing TomBSDF 0.2.1 users can keep their zipmod.
- **0.2.1 is a stable KKS shader-resource release.** MaterialEditor now discovers the rectangle shader from a dedicated prefab, not the placeable light. No ME update or cache reset is required. [Changes and upgrade](RELEASE-NOTES-0.2.1.md).
- This repository is a rebuildable KKS source overlay, not a complete Unity project or an installable zipmod. [Installation and DLL paths](Assets/Mods/TomShadersBSDF/Documents/Installation.md). Compiled game packages are separate artifacts, not Git source.
- Core colors / physical shading retain their no-service fallback. The supported integrated installation uses the base's Companion **0.6.0 + matching Runtime/Core** for rectangles, screen refraction, transparent native-map reuse and automatic displacement bounds.
- Coverage is not optical transmission. Glass is a finite screen / parallel-slab approximation, not full GGX BTDF, nested media or a solid lens. Rectangles are unshadowed.
- Native Probe / SH needs scene data and the shared Probe runtime. No V+ / TomShadersX pack is required. No modern KK / Unity 5.6 port is included.
- The base companion promotes area integration for screenshots, not film / POM / Tess. The optional provider separately promotes planar and SSR captures. The showcase is a visual reference, not a performance claim.

Coverage uses an opaque checker, glass uses the matching scene-buffer service, and shadow tests use a shadow-only blocker. The grazing-light POM group is identified explicitly. [Capture notes](https://tomtom1010-iee.github.io/TomBSDF/CaptureNotes.html) explain the common display transform and image provenance.

## Hard-Surface Materials

[![Hard-Surface Materials](docs/01-material-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#01-material)

## Metallic and Roughness

[![Metallic and Roughness](docs/02-roughness-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#02-roughness)

## Anisotropy and Tangent Direction

[![Anisotropy and Tangent Direction](docs/03-anisotropy-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#03-anisotropy)

## Independent Clearcoat Layer

[![Independent Clearcoat Layer](docs/04-coat-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#04-coat)

## Thin-Film Interference

[![Thin-Film Interference](docs/05-thin-film-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#05-thin-film)

## Base, Detail and Coat Normals

[![Base, Detail and Coat Normals](docs/06-normals-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#06-normals)

## Cutout, Coverage Alpha and Back/Front

[![Cutout, Coverage Alpha and Back/Front](docs/07-coverage-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#07-coverage)

## Statistical Glints

[![Statistical Glints](docs/08-glints-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#08-glints)

## POM and Local Height Shadows

[![POM and Local Height Shadows](docs/09-pom-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#09-pom)

## Real Tessellation and Displacement

[![Real Tessellation and Displacement](docs/10-tess-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#10-tess)

## Finite Glass and Screen Refraction

[![Finite Glass and Screen Refraction](docs/11-glass-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#11-glass)

## Native, Environment and Area Lighting

[![Native, Environment and Area Lighting](docs/12-lighting-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#12-lighting)

## Native Real-Time Shadows

[![Native Real-Time Shadows](docs/13-shadows-board.png)](https://tomtom1010-iee.github.io/TomBSDF/#13-shadows)

## Development and License

Install Git LFS before cloning and run `git lfs pull`. Required prefabs, materials, Runtime, native LUTs and matching metadata are tracked; two large LUTs use LFS. Build outputs, cache, test intermediates, duplicate shader backups and obsolete tools remain excluded. Active legacy xukmi compatibility paths are retained.

Read the [build guide](Assets/Mods/TomShadersBSDF/Documents/Build-Guide.md), [documentation index](Assets/Mods/TomShadersBSDF/Documents/README.md), [contribution notes](CONTRIBUTING.md) and [support guide](SUPPORT.md). Before local edits, run `pwsh -File Tools/Validate-SourcePublication.ps1`. The old Unity compiler's cold-build issue is not declared fixed.

The repository [LICENSE](LICENSE), inherited [module MIT notice](Assets/Mods/TomShadersBSDF/LICENSE) and [LTC notice](Assets/Mods/TomShadersBSDF/ThirdParty/LTC-LICENSE.txt) are preserved.
