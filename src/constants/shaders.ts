export const MOLTEN_METAL_VERTEX_SHADER = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

export const MOLTEN_METAL_FRAGMENT_SHADER = `
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform vec3 uSpecular;
uniform float uSpeed;
uniform float uScale;

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    value += amp * noise(p);
    p = rot * p * 2.02;
    amp *= 0.5;
  }
  return value;
}

float moltenHeight(vec2 p, float t) {
  vec2 q = vec2(
    fbm(p + vec2(t * 0.22, -t * 0.16)),
    fbm(p + vec2(-t * 0.18, t * 0.24) + vec2(4.2, 1.7))
  );
  vec2 r = vec2(
    fbm(p + 2.4 * q + vec2(1.7, 9.2) + 0.18 * t),
    fbm(p + 2.4 * q + vec2(8.3, 2.8) - 0.14 * t)
  );
  return fbm(p + 2.2 * r);
}

void main() {
  vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
  vec2 p = (vUv - 0.5) * aspect * uScale;
  float t = uTime * uSpeed;

  float eps = 0.015;
  float h = moltenHeight(p, t);
  float hx = moltenHeight(p + vec2(eps, 0.0), t);
  float hy = moltenHeight(p + vec2(0.0, eps), t);

  vec3 normal = normalize(vec3((h - hx) * 7.5, (h - hy) * 7.5, 1.0));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 lightDir1 = normalize(vec3(cos(t * 0.35) * 0.7, sin(t * 0.28) * 0.6 + 0.3, 0.85));
  vec3 lightDir2 = normalize(vec3(-0.6, -0.4, 0.75));

  float diff1 = max(dot(normal, lightDir1), 0.0);
  float diff2 = max(dot(normal, lightDir2), 0.0);
  vec3 halfVec = normalize(lightDir1 + viewDir);
  float spec = pow(max(dot(normal, halfVec), 0.0), 34.0);
  float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);

  vec3 base = mix(uColorA, uColorB, smoothstep(0.18, 0.68, h));
  base = mix(base, uColorC, smoothstep(0.52, 0.92, h) * 0.85);

  vec3 metal = base * (0.62 + 0.45 * diff1 + 0.22 * diff2);
  metal += uSpecular * (spec * 0.68 + fresnel * 0.28);

  gl_FragColor = vec4(metal, 1.0);
}
`;
