export const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`

export const fragmentShader = `
  varying vec2 vUv;
  uniform vec3 baseColor;
  uniform sampler2D visaMask;
  uniform float spacing, contrast, strength, offset, sweep;

  float grain(vec2 p) {
    vec3 a = fract(p.xyx * .1031);
    a += dot(a, a.yzx + 33.33);
    return fract((a.x + a.y) * a.z) - .5;
  }

  // Vector strokes in millimetres, independent of the pinstripe pattern.
  float strokeDistance(vec2 p, vec2 a, vec2 b) {
    vec2 line = b - a;
    return length(p - a - line * clamp(dot(p - a, line) / dot(line, line), 0., 1.));
  }

  float axiaDistance(vec2 p) {
    // Mirror the two As around the centre of the wordmark.
    vec2 a = vec2(abs(abs(p.x - 8.35) - 6.), p.y);
    float d = strokeDistance(a, vec2(0., 3.6), vec2(2.35, 0.));
    d = min(d, strokeDistance(a, vec2(0., 1.15), vec2(1.5, 1.15)));
    vec2 x = vec2(abs(p.x - 7.4), p.y);
    d = min(d, strokeDistance(x, vec2(0., 1.8), vec2(1.95, 3.6)));
    d = min(d, strokeDistance(x, vec2(0., 1.8), vec2(1.95, 0.)));
    return min(d, strokeDistance(p, vec2(10.65, 0.), vec2(10.65, 3.6)));
  }

  void main() {
    // Card-local millimetres keep the radius and groove pitch in proportion.
    vec2 p = (vUv - .5) * vec2(85.6, 53.98);
    vec2 q = abs(p) - vec2(42.8, 26.99) + 3.2;
    float edge = 3.2 - length(max(q, 0.)) - min(max(q.x, q.y), 0.);
    float pixel = max(fwidth(edge), .001);
    float alpha = smoothstep(0., pixel, edge);

    // Concentric arcs give the engraving a gentle bend and constant pitch.
    float phase = length(p - vec2(106., -87.)) / max(spacing, .05);
    float footprint = fwidth(phase);
    float width = max(.065, footprint * .44);
    float groove = fract(phase + .5) - .5;
    float ridge = exp(-pow(abs(groove) / width, 2.));
    float recess = exp(-pow(abs(groove - .17) / width, 2.));
    float detail = contrast * (.065 / width) * (1. - smoothstep(.32, .72, footprint));

    float axis = dot(p, vec2(.61, -.793)) - offset;
    float band = exp(-axis * axis / 215.);
    float fill = .56 + .36 * vUv.y + .22 * cos(axis * .12);
    vec3 light = vec3(.55);
    vec3 finish = baseColor * fill + light * strength * band * (.55 + .45 * vUv.x);
    float distanceToSweep = axis - sweep;
    float reflection = exp(-distanceToSweep * distanceToSweep / 95.);
    finish += light * strength * 1.15 * reflection;
    finish *= 1. - detail * recess * .82;
    finish += light * detail * ridge * (.095 + .12 * band);
    finish *= 1. + .085 * grain(gl_FragCoord.xy);

    // Polished steel exposed through the dark finish, with a recessed edge.
    vec2 mark = p + vec2(38.3, -19.35);
    float distanceToMark = axiaDistance(mark);
    float aa = .55 * (85.6 * fwidth(vUv.x));
    float weight = max(.235, aa * .9);
    float lettering = 1. - smoothstep(weight - aa, weight + aa, distanceToMark);
    float inset = 1. - smoothstep(weight, weight + aa + .12, distanceToMark);
    vec2 visaUv = (p - vec2(19.8, -23.9)) / vec2(20., 10.);
    vec2 rimStep = vec2(.09, .12) / vec2(20., 10.);
    float inside = step(max(abs(visaUv.x - .5), abs(visaUv.y - .5)), .5);
    float visa = texture2D(visaMask, visaUv, -.5).a * inside;
    lettering = max(lettering, visa);
    inset = max(inset, texture2D(visaMask, visaUv - rimStep, -.5).a * inside);
    float polish = .44 + .15 * cos(mark.y * 1.5 + mark.x * .24 - offset * .2);
    polish += strength * (2.6 * reflection + band);
    float brush = grain(floor(gl_FragCoord.xy * vec2(.08, 1.)));
    finish = mix(finish * (1. - .75 * inset), vec3(.96, .98, 1.) * (polish + .055 * brush), lettering);

    float bevel = 1. - smoothstep(.0, .32 + pixel, edge);
    float rim = smoothstep(.0, .15, edge) * bevel;
    finish = finish * (1. - .66 * bevel) + rim * light * (.05 + .19 * vUv.y);
    gl_FragColor = vec4(finish, alpha);
    #include <colorspace_fragment>
  }
`
