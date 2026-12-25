/**
 * Rim light: the bright line the sun draws along the edge of an aircraft that
 * is turned toward it. The scene lights cannot give it, because the sun of the
 * painted sky stands behind the aircraft and their diffuse light ends at the
 * silhouette. It is added in the skin's own shader, so it costs no light and no
 * extra pass.
 */

import * as THREE from 'three'

export type Rim = {
  /** Colour × strength, in linear light. */
  color: THREE.IUniform<THREE.Color>
  /** Toward the sun ON SCREEN (x right, y up, z to the viewer): the sun is
   *  painted at a fixed place in the frame, so it is given in view space. */
  dir: THREE.IUniform<THREE.Vector3>
  /** The colour at full strength. */
  full: THREE.Color
}

export function createRim(color: THREE.ColorRepresentation, strength: number, x: number, y: number, z: number): Rim {
  const full = new THREE.Color(color).multiplyScalar(strength)
  return { color: { value: full.clone() }, dir: { value: new THREE.Vector3(x, y, z).normalize() }, full }
}

/** Dims the rim together with the sun that draws it (1 = full). */
export function setRimLevel(rim: Rim, level: number): void {
  rim.color.value.copy(rim.full).multiplyScalar(level)
}

/** Gives a skin the beat's rim. Call before its first compile. */
export function addRim(mat: THREE.Material, rim: Rim): void {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uRimColor = rim.color
    shader.uniforms.uRimDir = rim.dir
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRimColor;\nuniform vec3 uRimDir;')
      .replace(
        '#include <normal_fragment_maps>',
        // Part of the triangles of the desert models are wound the wrong way
        // round, so their normal points into the skin and takes its light from
        // the far side. The triangle itself tells which way is out; a normal that
        // only leans past the silhouette is left alone. `rimNormal` stays without
        // the painted relief, which would break the line up into glitter.
        `#include <normal_fragment_maps>
	vec3 rimNormal = nonPerturbedNormal;
	if (dot(rimNormal, cross(dFdx(vViewPosition), dFdy(vViewPosition))) < 0.0) {
		normal = reflect(normal, rimNormal);
		rimNormal = -rimNormal;
	}`,
      )
      .replace(
        '#include <opaque_fragment>',
        `float rimEdge = 1.0 - saturate(dot(rimNormal, geometryViewDir));
	float rimSide = smoothstep(-0.1, 0.75, dot(rimNormal, uRimDir));
	rimEdge *= rimEdge;
	outgoingLight += uRimColor * (rimEdge * rimEdge * rimSide);
	#include <opaque_fragment>`,
      )
  }
}
