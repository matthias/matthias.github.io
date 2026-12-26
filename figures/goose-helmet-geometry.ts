// Rigid flight helmet, visor and ear cups in the coat's local 3D form space.
// The whole assembly follows the head pose while Jelly deforms beneath it.
import type { FurGeometry, FurUniforms } from "./fur-renderer";
import {
  GOOSE_HELMET_FIT,
  GOOSE_HELMET_KINDS,
  type GooseHelmetKind,
} from "./goose-helmet-fit";

type Vertex = [number, number, number, number, number, number, number];
const TWO_PI = Math.PI * 2;

function createHelmetVertices(): Float32Array {
  const vertices: number[] = [];
  const triangle = (a: Vertex, b: Vertex, c: Vertex) => {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const cross = [
      ab[1] * ac[2] - ab[2] * ac[1],
      ab[2] * ac[0] - ab[0] * ac[2],
      ab[0] * ac[1] - ab[1] * ac[0],
    ];
    const ordered =
      cross[0] * a[3] + cross[1] * a[4] + cross[2] * a[5] < 0
        ? [a, c, b]
        : [a, b, c];
    for (const vertex of ordered) {
      vertices.push(...vertex);
    }
  };
  const patch = (
    rows: number,
    columns: number,
    point: (row: number, column: number) => Vertex
  ) => {
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const a = point(row / rows, column / columns);
        const b = point((row + 1) / rows, column / columns);
        const c = point((row + 1) / rows, (column + 1) / columns);
        const d = point(row / rows, (column + 1) / columns);
        triangle(a, b, c);
        triangle(a, c, d);
      }
    }
  };
  const dome = (
    theta: number,
    phi: number,
    material: number,
    rx = 44,
    ry = 48,
    rz = 44
  ): Vertex => {
    const sx = Math.sin(theta) * Math.sin(phi);
    const sy = -Math.cos(theta);
    const sz = Math.sin(theta) * Math.cos(phi);
    const n = [sx / rx, sy / ry, sz / rz];
    const length = Math.hypot(...n);
    return [
      60 + rx * sx,
      61 + ry * sy,
      rz * sz,
      n[0] / length,
      n[1] / length,
      n[2] / length,
      material,
    ];
  };

  const brimTheta = (phi: number) =>
    1.34 + 0.13 * Math.abs(Math.sin(phi)) + 0.14 * Math.max(0, -Math.cos(phi));

  // The continuous bowl curves down at the temples and around the back.
  // Its padded lower edge gives the shell a visible wall above the shield.
  patch(34, 112, (row, column) => {
    const phi = column * TWO_PI;
    return dome(0.002 + row * brimTheta(phi), phi, 0, 46, 51, 45);
  });
  patch(3, 112, (row, column) => {
    const phi = column * TWO_PI;
    return dome(brimTheta(phi) + row * 0.045, phi, 1, 46.2, 51.2, 45.2);
  });
  // Raised centre spine is part of the shell rather than a screen-space stripe.
  for (const azimuth of [0, Math.PI]) {
    patch(28, 4, (row, column) =>
      dome(
        0.03 + row * 1.3,
        azimuth + (column - 0.5) * 0.105,
        2,
        47.6,
        52.4,
        46.6
      )
    );
  }

  const ellipsoid = (
    x: number,
    y: number,
    z: number,
    rx: number,
    ry: number,
    rz: number,
    material: number
  ) => {
    patch(16, 28, (row, column) => {
      const theta = 0.001 + row * (Math.PI - 0.002);
      const phi = column * TWO_PI;
      const sx = Math.sin(theta) * Math.sin(phi);
      const sy = -Math.cos(theta);
      const sz = Math.sin(theta) * Math.cos(phi);
      const n = [sx / rx, sy / ry, sz / rz];
      const length = Math.hypot(...n);
      return [
        x + sx * rx,
        y + sy * ry,
        z + sz * rz,
        n[0] / length,
        n[1] / length,
        n[2] / length,
        material,
      ];
    });
  };
  ellipsoid(60, 9, 5, 5, 3, 6, 0);
  for (const side of [-1, 1]) {
    // Rounded side guards sit behind a soft receiver; no pointed tail hangs
    // below the cheek when the head turns.
    ellipsoid(60 + side * 41, 64, 3, 10.5, 19, 13.5, 0);
    ellipsoid(60 + side * 40, 66, 15, 8.5, 16, 10.5, 3);
    ellipsoid(60 + side * 44, 71, 28, 8.5, 21, 8, 4);
    ellipsoid(60 + side * 38, 70, 30, 5, 17, 5.5, 3);
    ellipsoid(60 + side * 46, 66, 31, 8, 12, 9.5, 4);
    ellipsoid(60 + side * 47, 66, 38, 5.2, 7.8, 4.6, 8);
    ellipsoid(60 + side * 48, 66, 42, 2.5, 3.2, 1.9, 9);
  }

  const visor = (
    vertical: number,
    horizontal: number,
    material: number,
    lift = 0
  ): Vertex => {
    const u = horizontal * 2 - 1;
    // Circular corner arcs narrow the upper and lower edges without pinching
    // the centre of the shield. The brow rises in the middle; the lower lip
    // bows below the eye as on the full-size flight visor.
    const cornerHeight = 0.3;
    const edge = Math.min(vertical, 1 - vertical);
    const corner = Math.max(0, (cornerHeight - edge) / cornerHeight);
    const width = 45 - 10 * (1 - Math.sqrt(Math.max(0, 1 - corner * corner)));
    const top = 40.8 + 6.4 * u * u;
    const bottom = 84.4 - 8.3 * u * u;
    const x = 60 + u * width;
    const y = top + (bottom - top) * vertical;
    const verticalArc = 1 - (vertical * 2 - 1) ** 2;
    const z = 51.4 + 5.7 * (1 - u * u) + 1.7 * verticalArc + lift;
    const n = [0.28 * u, 0.13 * (vertical * 2 - 1), 1];
    const length = Math.hypot(...n);
    return [x, y, z, n[0] / length, n[1] / length, n[2] / length, material];
  };
  patch(22, 72, (row, column) => visor(row, column, 5));
  // Moulded gasket follows the same convex surface, with a very slim silver
  // highlight on the brow. It remains 3D at the permitted head-turn angles.
  for (const [start, end] of [
    [0, 0.045],
    [0.965, 1],
  ]) {
    patch(2, 72, (row, column) =>
      visor(start + row * (end - start), column, 6, 0.95)
    );
  }
  for (const side of [0, 1]) {
    patch(16, 2, (row, column) =>
      visor(row, side === 0 ? column * 0.018 : 1 - column * 0.018, 6, 0.95)
    );
  }
  // Edge walls connect the transparent sheet to its raised seal. The front
  // rim therefore has actual thickness when the face tracks the pointer.
  for (const edge of [0, 1]) {
    patch(2, 72, (row, column) => visor(edge, column, 6, row * 1.4));
    patch(2, 24, (row, column) => visor(column, edge, 6, row * 1.4));
  }
  patch(1, 72, (row, column) => visor(row * 0.014, column, 7, 1.28));

  return new Float32Array(vertices);
}

const HELMET_VERTICES = createHelmetVertices();

function fitHelmetVertices(kind: GooseHelmetKind): Float32Array {
  const fit = GOOSE_HELMET_FIT[kind];
  if (kind === "round") {
    return HELMET_VERTICES;
  }
  const vertices = new Float32Array(HELMET_VERTICES.length);
  for (let i = 0; i < vertices.length; i += 7) {
    const y = HELMET_VERTICES[i + 1];
    const taper = 1 - fit.taper * Math.max(0, (61 - y) / 48);
    const width = fit.width * taper;
    const depth = fit.depth * taper;
    const crown = Math.min(1, Math.max(0, (47 - y) / 34));
    const crownLift = fit.crownLift * crown * crown * (3 - 2 * crown);
    vertices[i] = 60 + (HELMET_VERTICES[i] - 60) * width;
    vertices[i + 1] = 61 + (y - 61) * fit.height + fit.offsetY - crownLift;
    vertices[i + 2] = HELMET_VERTICES[i + 2] * depth;
    const nx = HELMET_VERTICES[i + 3] / width;
    const ny = HELMET_VERTICES[i + 4] / fit.height;
    const nz = HELMET_VERTICES[i + 5] / depth;
    const length = Math.hypot(nx, ny, nz);
    vertices[i + 3] = nx / length;
    vertices[i + 4] = ny / length;
    vertices[i + 5] = nz / length;
    vertices[i + 6] = HELMET_VERTICES[i + 6];
  }
  return vertices;
}

export function createGooseHelmetGeometry(
  gl: WebGL2RenderingContext,
  program: WebGLProgram
): FurGeometry {
  const buffers = new Map<GooseHelmetKind, WebGLBuffer>();
  for (const kind of GOOSE_HELMET_KINDS) {
    const buffer = gl.createBuffer();
    if (!buffer) {
      for (const allocated of buffers.values()) {
        gl.deleteBuffer(allocated);
      }
      throw new Error("figure: helmet allocation failed");
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, fitHelmetVertices(kind), gl.STATIC_DRAW);
    buffers.set(kind, buffer);
  }
  const attributes = [
    ["aPosition", 3, 0],
    ["aNormal", 3, 12],
    ["aMaterial", 1, 24],
  ] as const;
  return {
    draw(u: FurUniforms) {
      if (!(u.gooseHelmet && u.helmetKind)) {
        return;
      }
      const buffer = buffers.get(u.helmetKind);
      if (!buffer) {
        throw new Error("figure: helmet shape is missing");
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      for (const [name, size, offset] of attributes) {
        const location = gl.getAttribLocation(program, name);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, 28, offset);
      }
      gl.drawArrays(gl.TRIANGLES, 0, HELMET_VERTICES.length / 7);
    },
    dispose() {
      for (const buffer of buffers.values()) {
        gl.deleteBuffer(buffer);
      }
    },
  };
}
