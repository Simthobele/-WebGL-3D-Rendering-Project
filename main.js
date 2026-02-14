const canvas = document.querySelector(`canvas`);
const webgl = canvas.getContext(`webgl`);

webgl.clearColor(.3, .6, .5, 1);
webgl.clear(webgl.COLOR_BUFFER_BIT);

const vertices = new Float32Array([
    //FRONT FACE
    .5, .5, .5,
    .5, -.5, .5,
    -.5, .5, .5,
    -.5, .5, .5,
    .5, -.5, .5,
    -.5, -.5, .5,

    //LEFT FACE
    -.5, .5, .5,
    -.5, -.5, .5,
    -.5, .5, -.5,
    -.5, .5, -.5,
    -.5, -.5, .5,
    -.5, -.5, -.5,

    //BACK FACE
    -.5, .5, -.5,
    -.5, -.5, -.5,
    .5, .5, -.5,
    .5, .5, -.5,
    -.5, -.5, -.5,
    .5, -.5, -.5,

    //RIGHT FACE
    .5, .5, -.5,
    .5, -.5, -.5,
    .5, .5, .5,
    .5, .5, .5,
    .5, -.5, -.5,
    .5, -.5, .5,

    //TOP FACE
    .5, .5, .5,
    .5, .5, -.5,
    -.5, .5, .5,
    -.5, .5, .5,
    .5, .5, -.5,
    -.5, .5, -.5,

    //BOTTOM FACE
    -.5, -.5, -.5,
    -.5, -.5, .5,
    .5, -.5, -.5,
    .5, -.5, -.5,
    -.5, -.5, .5,
    .5, -.5, .5,


    // Pyramid vertices

    // Base
   -0.3, -0.5, -0.3,
   0.3, -0.5, -0.3,
   0.3, -0.5,  0.3,
   0.3, -0.5,  0.3,
  0.3, -0.5,  -0.3,
  -0.3, -0.5, 0.3,

   // Sides
  -0.3, -0.5, -0.3,
   0.3, -0.5, -0.3,
   0.0,  0.5,  0.0,

   0.3, -0.5, -0.3,
   0.3, -0.5,  0.3,
   0.0,  0.5,  0.0,

   0.3, -0.5,  0.3,
  -0.3, -0.5,  0.3,
   0.0,  0.5,  0.0,

  -0.3, -0.5,  0.3,
  -0.3, -0.5, -0.3,
   0.0,  0.5,  0.0,
]);

const color = new Float32Array([
    //FRONT COLOR RED
    1.0, 0, 0, 1.0,
    1.0, 0, 0, 1.0,
    1.0, 0, 0, 1.0,

    1.0, 0, 0, 1.0,
    1.0, 0, 0, 1.0,
    1.0, 0, 0, 1.0,

    //LEFT COLOR BLUE
    0, 0, 1.0, 1.0,
    0, 0, 1.0, 1.0,
    0, 0, 1.0, 1.0,

    0, 0, 1.0, 1.0,
    0, 0, 1.0, 1.0,
    0, 0, 1.0, 1.0,

    // BACK FACE 
    1.0, 1.0, 0, 1.0,
    1.0, 1.0, 0, 1.0,
    1.0, 1.0, 0, 1.0,

    1.0, 1.0, 0, 1.0,
    1.0, 1.0, 0, 1.0,
    1.0, 1.0, 0, 1.0,

    //RIGHT FACE
    0.5, 0.5, 0, 1.0,
    0.5, 0.5, 0, 1.0,
    0.5, 0.5, 0, 1.0,

    0.5, 0.5, 0, 1.0,
    0.5, 0.5, 0, 1.0,
    0.5, 0.5, 0, 1.0,

    //TOP FACE
    0, 1.0, 0, 1.0,
    0, 1.0, 0, 1.0,
    0, 1.0, 0, 1.0,

    0, 1.0, 0, 1.0,
    0, 1.0, 0, 1.0,
    0, 1.0, 0, 1.0,

    //BOTTOM FACE
    1.0, 1.0, 1.0, 1.0,
    1.0, 1.0, 1.0, 1.0,
    1.0, 1.0, 1.0, 1.0,

    1.0, 1.0, 1.0, 1.0,
    1.0, 1.0, 1.0, 1.0,
    1.0, 1.0, 1.0, 1.0,


    // Colors for each vertex of the pyramid

    // Base
    0.5, 0.1, 0.5, 1.0,
    0.5, 0.1, 0.5, 1.0,
    0.5, 0.1, 0.5, 1.0,

    0.5, 0.1, 0.5, 1.0,
    0.5, 0.1, 0.5, 1.0,
    0.5, 0.1, 0.5, 1.0,

    // Sides 
    1.0, 0, 0, 1.0,
    1.0, 0, 0, 1.0,
    1.0, 0, 0, 1.0,

    1.0, 0.5, 0.5, 1.0,
    1.0, 0.5, 0.5, 1.0,
    1.0, 0.5, 0.5, 1.0,

    0, 0, 0, 1.0,
    0, 0, 0, 1.0,
    0, 0, 0, 1.0,

]);

const buffer = webgl.createBuffer();
webgl.bindBuffer(webgl.ARRAY_BUFFER, buffer);
webgl.bufferData(webgl.ARRAY_BUFFER, vertices, webgl.STATIC_DRAW);

const colorBuffer = webgl.createBuffer();
webgl.bindBuffer(webgl.ARRAY_BUFFER, colorBuffer);
webgl.bufferData(webgl.ARRAY_BUFFER, color, webgl.STATIC_DRAW);

const vsSource = `
    attribute vec3 pos;
    attribute vec4 color;
    varying vec4 vColor;

    uniform mat4 matrix;
    uniform mat4 projectionMatrix;

    void main(){
        vColor = color;
        gl_Position =  projectionMatrix * matrix * vec4(pos, 1);
    }
`;

const fsSource = `
   precision mediump float;
   varying vec4 vColor;

   void main(){
      gl_FragColor = vColor;
   }
`;

const vertexShader = webgl.createShader(webgl.VERTEX_SHADER);
webgl.shaderSource(vertexShader, vsSource);
webgl.compileShader(vertexShader);

const fragmentShader = webgl.createShader(webgl.FRAGMENT_SHADER);
webgl.shaderSource(fragmentShader, fsSource);
webgl.compileShader(fragmentShader);

const program = webgl.createProgram();
webgl.attachShader(program, vertexShader);
webgl.attachShader(program, fragmentShader);
webgl.linkProgram(program);

const posLocation = webgl.getAttribLocation(program, `pos`);
webgl.enableVertexAttribArray(posLocation);
webgl.bindBuffer(webgl.ARRAY_BUFFER, buffer);
webgl.vertexAttribPointer(posLocation, 3, webgl.FLOAT, false, 0, 0);

const colorLocation = webgl.getAttribLocation(program, `color`);
webgl.enableVertexAttribArray(colorLocation);
webgl.bindBuffer(webgl.ARRAY_BUFFER, colorBuffer);
webgl.vertexAttribPointer(colorLocation, 4, webgl.FLOAT, false, 0, 0);

webgl.useProgram(program);

const uniformLocation = {
    matrix: webgl.getUniformLocation(program, `matrix`),
    projectionMatrix: webgl.getUniformLocation(program, 'projectionMatrix'),

};

const { mat4 } = glMatrix;
const matrix = mat4.create();
const projectionMatrix = mat4.create();
let angle = 0;

mat4.perspective(projectionMatrix, Math.PI / 4, canvas.width / canvas.height, 0.1, 100.0);

function animate(){
    requestAnimationFrame(animate);
    mat4.identity(matrix);
    angle += 0.01;

    // Circular movement
    const radius = 0.5;
    const x = radius * Math.cos(angle);
    const y = radius * Math.sin(angle);
    mat4.translate(matrix, matrix, [x, y, -3]);
    mat4.scale(matrix, matrix, [.5, .5, 1]);

    // Rotation
    mat4.rotateX(matrix, matrix, angle);
    mat4.rotateY(matrix, matrix, angle);

    webgl.uniformMatrix4fv(uniformLocation.matrix, false, matrix);
    webgl.uniformMatrix4fv(uniformLocation.projectionMatrix, false, projectionMatrix);
    webgl.clear(webgl.COLOR_BUFFER_BIT);
    webgl.drawArrays(webgl.TRIANGLES, 0, vertices.length / 3);
}

animate();


