[Explore the new showcase](https://tomtom1010-iee.github.io/TomBSDF/) · [Compare the reflections](https://tomtom1010-iee.github.io/TomBSDF/#reflections) · [52 material renders](https://tomtom1010-iee.github.io/TomBSDF/Gallery.html)

This is the Studio Reflections edition of **TomBSDF 0.2.1**. The shader zipmod is byte-identical to [v0.2.1](https://github.com/tomTom1010-IEE/TomBSDF/releases/tag/v0.2.1). If you already have it, keep it. The new runtime is distributed separately.

## In Studio

1. Close Studio. Install the [Infrastructure 0.2.0 base](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/releases/download/v0.2.0/TomRenderInfrastructure-KKS-0.2.0.zip) once. It includes Lighting Probes 0.2.6. Remove older copies of the same GUID first.
2. From `TomBSDF-KKS-0.2.1.zip` copy **only** the `mods` folder to the KKS root. Keep the zipmod intact. Do not install two versions together.
3. For mirrors, water and glossy surfaces, add the [Reflections ZIP](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/releases/download/v0.2.0/TomRenderInfrastructure-KKS-Reflections-0.2.0.zip). See [setup and limits](https://github.com/tomTom1010-IEE/TomRenderInfrastructure/blob/v0.2.0/docs/Reflections-Install.md).
4. In Studio, add a Planar Reflection Surface and match the group and weight on your BSDF material. Add Screen Space Reflection Settings to enable screen hits. Unused coverage falls back to local probes, then sky.

## Offline showcase

Extract `TomBSDF-Showcase-0.2.1.zip` outside the game and open `docs/index.html`. Compare three Rainline views and inspect all 13 groups of material spheres. The wet asphalt, patchy water film and ripple settings are examples, not changed defaults. No scene cards or test plugins are included.

At some Rainline angles SSR showed dark speckles on glass. One 4K/2x view also had a dark road patch with SSR off. Native 4K avoided the patch in that view. See [capture notes](https://tomtom1010-iee.github.io/TomBSDF/CaptureNotes.html).

The shader archive contains no runtime DLLs. SHA-256 of `TomBSDF-KKS-0.2.1.zipmod`: `bde68759700cd20d084fac69cc2317d8622f545f63c4b5faf47639e53ec73564`.
