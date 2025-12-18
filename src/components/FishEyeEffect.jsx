import React, { forwardRef, useMemo } from 'react'
import { Uniform } from 'three'
import { Effect, BlendFunction } from 'postprocessing'

const fragmentShader = /* glsl */ `
uniform sampler2D inputBuffer;
uniform float strength;

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  // move UV from [0,1] to [-1,1]
  vec2 centered = uv * 2.0 - 1.0;

  float r = length(centered);
  float theta = atan(centered.y, centered.x);

  // simple barrel distortion: r' = r + k * r^3
  float k = strength;
  float rDistorted = r + k * r * r * r;

  vec2 distorted = rDistorted * vec2(cos(theta), sin(theta));
  vec2 sampleUv = distorted * 0.5 + 0.5;

  // outside the circle: fade to black
  if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
    outputColor = vec4(0.0, 0.0, 0.0, 1.0);
  } else {
    outputColor = texture2D(inputBuffer, sampleUv);
  }
}
`

class FishEyeEffectImpl extends Effect {
    constructor({ strength = 0.5 } = {}) {
        super('FishEyeEffect', fragmentShader, {
            blendFunction: BlendFunction.NORMAL,
            uniforms: new Map([
                ['strength', new Uniform(strength)],
            ]),
        })
    }
}

/**
 * React wrapper for the FishEye postprocessing effect.
 * Use inside <EffectComposer> like: <FishEye strength={0.6} />
 */
export const FishEye = forwardRef(function FishEye({ strength = 0.5 }, ref) {
    const effect = useMemo(
        () => new FishEyeEffectImpl({ strength }),
        [strength]
    )

    return <primitive ref={ref} object={effect} dispose={null} />
})
