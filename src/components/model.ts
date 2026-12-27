import { Shape, ExtrudeGeometry } from "three";
import svg from "../mark.svg?raw";

// Coordinates in the supplied monogram use a top-left origin.
function outline(path: string) {
  const tokens = path.match(/[A-Z]|[\d.]+/g)!;
  const next = () => Number(tokens.shift());
  const shape = new Shape();
  let x = 0,
    y = 0;
  while (tokens.length) {
    const op = tokens.shift();
    if (op === "Z") {
      shape.closePath();
      break;
    }
    if (op === "C") {
      const a = next(),
        b = -next(),
        c = next(),
        d = -next();
      x = next();
      y = -next();
      shape.bezierCurveTo(a, b, c, d, x, y);
      continue;
    }
    if (op !== "V") x = next();
    if (op !== "H") y = -next();
    if (op === "M") shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  return shape;
}
const vertex = `#version 300 es
in vec3 pos;
in vec3 normal;
uniform vec3 angles;
uniform float turn;
out vec3 n;
out vec3 world;
out vec3 obj;
void main(){
 vec3 c=cos(angles),s=sin(angles);
 mat3 rx=mat3(1,0,0,0,c.x,s.x,0,-s.x,c.x);
 mat3 ry=mat3(c.y,0,-s.y,0,1,0,s.y,0,c.y);
 mat3 rz=mat3(c.z,s.z,0,-s.z,c.z,0,0,0,1);
 mat3 model=rz*ry*rx;
 obj=pos;
 world=model*vec3(pos.x,pos.y*(1.+.21*turn),pos.z*(1.-.72*turn));
 n=model*normal;
 gl_Position=vec4(world.xy/218.,-world.z/540.,1.-(1.-turn)*world.z/1040.);
}`;
const fragment = `#version 300 es
precision highp float;
in vec3 n;
in vec3 world;
in vec3 obj;
uniform float turn;
uniform float blue;
uniform float light;
out vec4 color;
float strip(float x,float center,float width){return exp(-pow(abs((x-center)/width),2.));}
void main(){
 vec3 N=normalize(n);
 vec3 V=normalize(vec3(0,0,1040)-world);
 vec3 R=reflect(-V,N);
 float facing=clamp(dot(N,V),0.,1.);
 float line=R.y+.43*R.x+world.y*.0022;
 float plane=world.y*.002+world.x*.001;
 float key=max(0.,dot(N,normalize(vec3(-.5,.9,.5))));
 float chrome= .14+.43*key+.18*R.x+.13*sin(line*7.)+.25*strip(line,.54,.21)+.55*strip(line,-.75,.095)+.5*strip(line,.12,.05);
 vec3 silver=mix(vec3(.69,.76,.9),vec3(1.),.55+plane+.16*sin(line*4.));
 vec3 cobalt=mix(vec3(.015,.125,.83),vec3(.22,.53,1.),.47+plane+.19*sin(line*5.));
 vec3 face=mix(mix(silver,vec3(.09,.115,.17)+plane*.17,light),cobalt,blue);
 vec3 edge=mix(mix(vec3(.80,.87,1.),vec3(.32,.39,.55),light),vec3(.13,.32,1.05),blue)*chrome;
 float front=smoothstep(27.95,28.,obj.z);
 vec3 col=mix(edge,face,front);
 float bevel=smoothstep(24.9,25.5,abs(obj.z))*(1.-front);
 col+=bevel*(.11+.78*strip(line,.35,.22)+.75*strip(line,-.85,.21)+.45*key);
 col+=.09*strip(abs(obj.z),23.,.8);
 col+=.16*pow(1.-facing,3.);
 col+=.13*strip(line,.2,.17)*front;
 vec3 rim=mix(vec3(.03,.16,.82),vec3(.26,.64,1.),.5+world.x*.06);
 color=vec4(mix(col,rim,smoothstep(.72,1.,turn)),1.);
}`;

export function createModel(gl: WebGL2RenderingContext) {
  function compile(type: number, code: string) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  }
  const program = gl.createProgram()!;
  for (const s of [
    compile(gl.VERTEX_SHADER, vertex),
    compile(gl.FRAGMENT_SHADER, fragment),
  ]) {
    gl.attachShader(program, s);
    gl.deleteShader(s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program) ?? "link");
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const angles = uniform("angles"),
    turn = uniform("turn"),
    blue = uniform("blue"),
    light = uniform("light");
  const buffers: WebGLBuffer[] = [];
  const parts = Array.from(svg.matchAll(/ d="([^"]+)"/g), ([, path]) => {
    const geo = new ExtrudeGeometry(outline(path), {
      depth: 50,
      bevelSize: 2.3,
      bevelThickness: 3,
      bevelSegments: 4,
      curveSegments: 20,
    });
    geo.translate(-140.5, 145, -25);
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    for (const name of ["position", "normal"]) {
      const buffer = gl.createBuffer()!;
      buffers.push(buffer);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        geo.getAttribute(name).array,
        gl.STATIC_DRAW,
      );
      const index = gl.getAttribLocation(
        program,
        name === "position" ? "pos" : name,
      );
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index, 3, gl.FLOAT, false, 0, 0);
    }
    const count = geo.getAttribute("position").count;
    geo.dispose();
    return { vao, count };
  });
  return {
    draw(x: number, y: number, progress: number, isLight: boolean) {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform3f(angles, x, y, -0.115 * (1 - progress));
      gl.uniform1f(light, isLight ? 1 : 0);
      gl.uniform1f(turn, progress);
      parts.forEach(({ vao, count }, i) => {
        gl.uniform1f(blue, i < 2 ? 1 : 0);
        gl.bindVertexArray(vao);
        gl.drawArrays(gl.TRIANGLES, 0, count);
      });
    },
    dispose() {
      parts.forEach(({ vao }) => gl.deleteVertexArray(vao));
      buffers.forEach((b) => gl.deleteBuffer(b));
      gl.deleteProgram(program);
    },
  };
}
