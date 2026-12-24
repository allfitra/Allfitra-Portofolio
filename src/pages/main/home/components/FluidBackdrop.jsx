import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

import { useTheme } from '@/utils/themeContext';

const VERTEX = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

const FRAGMENT = `
precision mediump float;
uniform vec2 size; uniform vec2 pointer; uniform float time; uniform float light;
void main(){
  vec2 uv = gl_FragCoord.xy / size;
  vec2 q = uv; q.x *= size.x / size.y;
  vec2 m = pointer; m.x *= size.x / size.y;
  float pull = exp(-dot(q - m, q - m) * 3.0);
  q += (q - m) * pull * 0.35;
  for (float i = 1.0; i < 4.0; i++) {
    q.x += 0.42 / i * sin(i * 1.7 * q.y + time * 0.32 + i);
    q.y += 0.36 / i * cos(i * 1.5 * q.x + time * 0.26);
  }
  float a = 0.5 + 0.5 * sin(q.x * 1.6 + q.y * 1.3);
  float b = 0.5 + 0.5 * sin(q.y * 2.1 - q.x * 0.7 + 1.6);
  vec3 base = mix(vec3(0.031,0.075,0.067), vec3(0.953,0.965,0.957), light);
  vec3 teal = mix(vec3(0.05,0.40,0.38), vec3(0.45,0.82,0.78), light);
  vec3 sun  = mix(vec3(0.86,0.50,0.12), vec3(1.0,0.76,0.36), light);
  vec3 color = mix(base, teal, smoothstep(0.35, 1.0, a) * 0.9);
  color = mix(color, sun, smoothstep(0.80, 1.0, a * b + pull * 0.16) * 0.75);
  color = mix(base, color, smoothstep(0.0, 0.32, uv.y));
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor = vec4(color + (grain - 0.5) * 0.045, 1.0);
}`;

const compile = (gl, type, source) => {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
};

/** Latar cair yang mengikuti kursor. Tanpa WebGL, warna latar halaman tetap terlihat. */
export const FluidBackdrop = () => {
  const ref = useRef(null);
  const { theme } = useTheme();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
    if (!gl) return undefined;

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name) => gl.getUniformLocation(program, name);
    const [size, pointer, time] = ['size', 'pointer', 'time'].map(uniform);
    gl.uniform1f(uniform('light'), theme === 'light' ? 1 : 0);

    const target = { x: 0.7, y: 0.6 };
    const current = { ...target };
    let frame = 0;
    let visible = true;

    const draw = (now) => {
      current.x += (target.x - current.x) * 0.05;
      current.y += (target.y - current.y) * 0.05;
      gl.uniform2f(pointer, current.x, current.y);
      gl.uniform1f(time, now / 1000 + 20);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now) => {
      draw(now);
      frame = visible && !reduceMotion ? requestAnimationFrame(loop) : 0;
    };
    // Gradasinya lembut, jadi setengah resolusi sudah cukup dan jauh lebih ringan.
    const resize = () => {
      canvas.width = Math.max(1, Math.round(canvas.clientWidth / 2));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight / 2));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(size, canvas.width, canvas.height);
      draw(performance.now());
    };
    const onMove = (event) => {
      const box = canvas.getBoundingClientRect();
      target.x = (event.clientX - box.left) / box.width;
      target.y = 1 - (event.clientY - box.top) / box.height;
    };

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(loop);
    });
    viewObserver.observe(canvas);
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [theme, reduceMotion]);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
};
