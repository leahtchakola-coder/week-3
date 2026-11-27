/* DM3008 Generative Art — Week 3
 * Project: "Tiles"
 * Author: Leah Chakola, 2026
 *
 * One translucent quadrilateral is drawn every frame. Its four corners
 * are calculated from two changing numbers, i and j, so each new shape
 * is placed slightly differently from the last. Because the background
 * is only drawn once, the shapes pile up on top of each other like
 * overlapping coloured tiles, building a layered pattern over time.
 * Modulo cycles the tiles through four colours, and a bit shift makes
 * i jump around unpredictably, so the tiles land in surprising places.
 *
 * Changes from the template:
 * - Dark background drawn once in setup(), so the shapes build up
 * - Slower frame rate (10fps) so the pattern grows gradually
 * - Brighter white outline (alpha 40 instead of 9)
 * - Modulo 4 cycles the fill through pink, green, blue and yellow
 *   instead of a single near-black fill
 * - Third point offset changed from -50 to -150 to stretch the shapes
 * - Bit shift amount uses j % 3 instead of j % 4
 * - Rewrote the compressed template into named points (x1, y1...)
 *   so each step is easier to read
 *
 * Based on the Week 3 template by Ashley Hi (2026).
 */

let s = 900; // canvas size
let i = 0; // controls several corners; jumps around because of the bit shift
let j = 0; // goes up by 1 every frame

function setup() {
  createCanvas(s, s);
  background(15); // drawn once, so every shape stays on the canvas
  frameRate(10); // slower, so you can watch the pattern grow
  stroke(255, 40); // faint white outline that builds up where shapes overlap
}

function draw() {
  // ---------- Colour ----------
  // j % 4 cycles 0, 1, 2, 3, so the colours repeat
  // pink, green, blue, yellow, pink...
  let colourChoice = j % 4;

  if (colourChoice == 0) fill(255, 80, 160, 35); // pink
  if (colourChoice == 1) fill(80, 255, 150, 35); // green
  if (colourChoice == 2) fill(80, 150, 255, 35); // blue
  if (colourChoice == 3) fill(255, 220, 70, 35); // yellow

  // ---------- Four corners of the quad ----------
  // Point 1: (i, j). i++ and j++ use the current value, then add 1
  let x1 = i++;
  let y1 = j++;

  // Point 2: (j, i). Swapping i and j links the x and y movement
  let x2 = j;
  let y2 = i;

  // Point 3: moves right to left while moving down;
  // the -150 offset stretches the shape
  let x3 = s - i;
  let y3 = i - 150;

  // Point 4: moves diagonally from the top right towards the bottom left
  let x4 = s - j;
  let y4 = j;

  quad(x1, y1, x2, y2, x3, y3, x4, y4);

  // ---------- Update i ----------
  // Left bit shift: i << 1 doubles i, i << 2 multiplies it by 4.
  // j % 3 cycles 0, 1, 2, so i sometimes stays, doubles or quadruples.
  // These sudden jumps make the tiles land in unpredictable places.
  let shiftAmount = j % 3;
  i = i << shiftAmount;

  // Keep i between 0 and 1199 by wrapping it around
  i = i % 1200;

  // ---------- Update j ----------
  // Keep j between 0 and 899, so it keeps sweeping across the canvas
  j = j % s;
}
