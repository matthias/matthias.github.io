import { FUR_COMMON_GLSL } from "./fur-shader";

export const GOOSE_HELMET_VERTEX_SHADER = `${FUR_COMMON_GLSL}
in vec3 aPosition;
in vec3 aNormal;
in float aMaterial;
out vec3 vNormal;
out vec3 vLocal;
flat out int vMaterial;

// Flight gear is rigid: it follows the head without inheriting jelly dents.
vec3 poseHelmet(vec3 p) {
  float w = TAU * uTime / uPeriod;
  vec3 q = p - vec3(60.0, 60.0, 0.0);
  q.xy += uLean * (1.15 - p.y / 120.0) * 0.3;
  q = rotateCoat(q);
  q.xy += vec2(60.0 + sin(w) * 1.5, 60.0 + cos(w * 0.8) * 1.1);
  return q;
}

void main() {
  vNormal = rotateCoat(aNormal);
  vLocal = aPosition;
  vMaterial = int(aMaterial + 0.5);
  gl_Position = projectCoat(poseHelmet(aPosition));
}
`;

export const GOOSE_HELMET_FRAGMENT_SHADER = `${FUR_COMMON_GLSL}
in vec3 vNormal;
in vec3 vLocal;
flat in int vMaterial;
out vec4 outColor;

float stripe(float offset, float halfWidth) {
  float aa = max(fwidth(offset) * 0.8, 0.4);
  return 1.0 - smoothstep(halfWidth - aa, halfWidth + aa, abs(offset));
}

vec3 enamel(vec3 paint, vec3 normal, vec3 light, vec3 view) {
  vec3 halfVector = normalize(light + view);
  float key = max(dot(normal, light), 0.0);
  float bounce = max(dot(normal, normalize(vec3(0.6, 0.38, 0.7))), 0.0);
  float broad = pow(max(dot(normal, halfVector), 0.0), 18.0);
  float sharp = pow(max(dot(normal, halfVector), 0.0), 88.0);
  float edge = pow(1.0 - max(dot(normal, view), 0.0), 3.0);
  vec3 shaded = paint * (0.27 + 0.66 * key + 0.14 * bounce);
  shaded += vec3(1.0, 0.66, 0.54) * broad * 0.19;
  shaded += vec3(1.0, 0.88, 0.77) * sharp * 0.52;
  return shaded + paint * edge * 0.18;
}

void main() {
  vec3 normal = normalize(vNormal);
  vec3 light = normalize(uLight);
  vec3 view = vec3(0.0, 0.0, 1.0);
  float facing = clamp(dot(normal, view), 0.0, 1.0);
  vec3 red = vec3(0.97, 0.018, 0.022);
  vec3 color;
  vec3 surfaceReflection = vec3(0.0);
  float alpha = 1.0;

  if (vMaterial == 0) {
    // Angular racing graphics follow the dome into the sides, not the screen.
    float azimuth = atan(abs(vLocal.x - 60.0), max(vLocal.z, 1.0));
    float front = smoothstep(-8.0, 3.0, vLocal.z);
    float wing = smoothstep(0.12, 0.24, azimuth) * front;
    // Two abrupt angle changes form a painted lightning wing on each temple.
    float kink = 9.0 * clamp((azimuth - 0.36) / 0.08, 0.0, 1.0)
      - 9.5 * clamp((azimuth - 0.7) / 0.09, 0.0, 1.0);
    float sweep = 23.0 + 11.2 * azimuth + kink;
    float blue = stripe(vLocal.y - sweep, 3.6) * wing;
    float white = stripe(vLocal.y - (sweep + 5.9), 2.7) * wing;
    float lowerBolt = stripe(vLocal.y - (sweep + 12.0), 2.8)
      * smoothstep(0.48, 0.6, azimuth) * front;
    float lowerEdge = stripe(vLocal.y - (sweep + 16.4), 1.35)
      * smoothstep(0.52, 0.64, azimuth) * front;
    float crownFlash = stripe(vLocal.y - (sweep - 10.5), 2.7)
      * smoothstep(0.65, 0.75, azimuth)
      * (1.0 - smoothstep(1.23, 1.38, azimuth)) * front;
    vec3 paint = mix(red, vec3(0.012, 0.13, 0.75), blue);
    paint = mix(paint, vec3(0.97, 0.96, 0.91), white);
    paint = mix(paint, vec3(0.018, 0.15, 0.72), lowerBolt);
    paint = mix(paint, vec3(0.97, 0.96, 0.91), lowerEdge);
    paint = mix(paint, vec3(0.015, 0.13, 0.69), crownFlash);
    color = enamel(paint, normal, light, view);
  } else if (vMaterial == 2 || vMaterial == 4 || vMaterial == 8) {
    color = enamel(vMaterial == 2 ? vec3(0.92, 0.025, 0.027) : red,
      normal, light, view);
    if (vMaterial == 2) {
      float spine = 1.0 - smoothstep(0.3, 1.6, abs(vLocal.x - 60.0));
      color += vec3(1.0, 0.19, 0.12) * spine * 0.11;
    }
  } else if (vMaterial == 1 || vMaterial == 3 || vMaterial == 6) {
    // Visor seal and ear padding are separate dark, softly reflective rubber.
    vec3 rubber = vMaterial == 3
      ? vec3(0.012, 0.015, 0.019)
      : vec3(0.018, 0.022, 0.028);
    float diffuse = max(dot(normal, light), 0.0);
    float glint = pow(max(dot(normal, normalize(light + view)), 0.0), 48.0);
    color = rubber * (0.52 + 0.65 * diffuse)
      + vec3(0.11, 0.14, 0.18) * glint * (vMaterial == 3 ? 0.22 : 0.5);
  } else if (vMaterial == 7 || vMaterial == 9) {
    float diffuse = max(dot(normal, light), 0.0);
    float glint = pow(max(dot(normal, normalize(light + view)), 0.0), 45.0);
    color = vec3(0.28, 0.31, 0.35) * (0.4 + 0.75 * diffuse)
      + vec3(0.91, 0.93, 0.94) * glint * 0.7;
  } else {
    // Convex smoke shield: clear enough over the single eye, dense at its rim.
    // The visor's shallow optical curvature needs an explicit edge density;
    // angle-only Fresnel would disappear at this small rendered size.
    float sideEdge = smoothstep(0.72, 1.02, abs(vLocal.x - 60.0) / 45.0);
    float edge = clamp(pow(1.0 - facing, 0.7) * 1.9
      + sideEdge * 0.65, 0.0, 1.0);
    vec2 eyeDistance = (vLocal.xy - uEye.xy) / vec2(22.0, 19.0);
    float eyeWindow = exp(-dot(eyeDistance, eyeDistance) * 1.7);
    float upperSmoke = 1.0 - smoothstep(43.0, 69.0, vLocal.y);
    float lowerClearing = smoothstep(50.0, 78.0, vLocal.y);
    alpha = clamp(0.64 + edge * 0.21 + upperSmoke * 0.08
      - lowerClearing * 0.11 - eyeWindow * 0.42, 0.21, 0.88);

    // Broad studio-like sweeps read as curved glass, without veiling the pupil.
    float upperSweep = exp(-pow((vLocal.y - 49.0
      - 0.08 * abs(vLocal.x - 60.0)) / 9.0, 2.0));
    float leftSweep = exp(-pow((vLocal.x - 29.0
      - 0.25 * (vLocal.y - 53.0)) / 12.0, 2.0));
    float rightSweep = exp(-pow((vLocal.x - 91.0
      + 0.18 * (vLocal.y - 52.0)) / 12.0, 2.0));
    float glint = pow(max(dot(normal, normalize(light + view)), 0.0), 64.0);
    float upperHalf = 1.0 - smoothstep(55.0, 74.0, vLocal.y);
    float reflection = (upperSweep * 0.48
      + leftSweep * 0.2 * upperHalf
      + rightSweep * 0.28 * upperHalf
      + glint * 0.2) * (1.0 - eyeWindow * 0.9);
    color = vec3(0.018, 0.036, 0.062);
    color += vec3(0.07, 0.12, 0.18) * edge * 0.7;
    // Reflected light sits on the glass; it must not vanish when transmission
    // becomes clear over the eye, as a premultiplied tint alone would.
    surfaceReflection = vec3(0.72, 0.82, 0.92) * reflection;
  }
  outColor = vec4(color * alpha + surfaceReflection, alpha);
}
`;
