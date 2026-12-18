import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const [,, entry, out, framesJson, scale] = process.argv;
const frames = JSON.parse(fs.readFileSync(framesJson)).frames;
const serveUrl = await bundle({entryPoint: entry});
const comp = await selectComposition({serveUrl, id: 'Video', chromiumOptions: {gl: 'angle'}, browserExecutable: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'});
fs.mkdirSync(out, {recursive: true});
for (const f of frames) {
  await renderStill({serveUrl, composition: comp, frame: f, output: `${out}/q_${String(f).padStart(5,'0')}.jpg`, imageFormat: 'jpeg', scale: Number(scale), chromiumOptions: {gl: 'angle'}, browserExecutable: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'});
  process.stdout.write('.');
}
console.log('ok');
