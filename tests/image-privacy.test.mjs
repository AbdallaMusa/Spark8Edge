import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { test } from 'node:test';

// Permit image-coding structures only. The website doesn't need colour profiles,
// comments, camera metadata or any other application-specific blocks.
const pngChunks = new Set(['IHDR', 'PLTE', 'IDAT', 'IEND', 'tRNS']);
const webpChunks = new Set(['VP8 ', 'VP8L', 'VP8X', 'ALPH']);
const pngSignature = Buffer.from('89504e470d0a1a0a', 'hex');

function checkChunks(file, data, png) {
  assert.ok(png ? data.subarray(0, 8).equals(pngSignature) : data.toString('ascii', 0, 4) === 'RIFF' && data.toString('ascii', 8, 12) === 'WEBP', `${file}: invalid image header`);
  if (!png) assert.equal(data.readUInt32LE(4) + 8, data.length, `${file}: bytes outside WebP container`);
  let offset = png ? 8 : 12;
  let ended = false;
  while (offset < data.length) {
    assert.ok(!ended && offset + (png ? 12 : 8) <= data.length, `${file}: unexpected data after image`);
    const kind = data.toString('ascii', offset + (png ? 4 : 0), offset + (png ? 8 : 4));
    const size = png ? data.readUInt32BE(offset) : data.readUInt32LE(offset + 4);
    assert.ok((png ? pngChunks : webpChunks).has(kind), `${file}: unexpected chunk ${kind}`);
    if (kind === 'VP8X') assert.equal(data[offset + 8] & 0x2e, 0, `${file}: WebP metadata or animation flag`);
    ended = kind === 'IEND';
    offset += (png ? 12 : 8) + size + (png ? 0 : size % 2);
  }
  assert.equal(offset, data.length, `${file}: invalid chunk extent`);
  if (png) assert.ok(ended, `${file}: missing PNG end marker`);
}

function checkJpeg(file, data) {
  assert.equal(data.readUInt16BE(0), 0xffd8, `${file}: missing JPEG start`);
  let entropy = false;
  for (let i = 2; i < data.length;) {
    if (entropy && data[i] !== 0xff) { i++; continue; }
    assert.equal(data[i++], 0xff, `${file}: invalid JPEG marker`);
    while (data[i] === 0xff) i++;
    const marker = data[i++];
    if (entropy && (marker === 0 || (marker >= 0xd0 && marker <= 0xd7))) continue;
    if (marker === 0xd9) {
      assert.equal(i, data.length, `${file}: data after JPEG end`);
      return;
    }
    assert.ok(!(marker >= 0xe0 && marker <= 0xef) && marker !== 0xfe, `${file}: JPEG application metadata or comment marker`);
    assert.ok(i + 2 <= data.length, `${file}: incomplete JPEG marker`);
    const size = data.readUInt16BE(i);
    assert.ok(size >= 2 && i + size <= data.length, `${file}: invalid JPEG marker size`);
    i += size;
    entropy = marker === 0xda;
  }
  assert.fail(`${file}: missing JPEG end marker`);
}

function checkIco(file, data) {
  assert.equal(data.readUInt32LE(0), 0x00010000, `${file}: invalid ICO header`);
  const count = data.readUInt16LE(4);
  assert.ok(count > 0 && 6 + count * 16 <= data.length);
  let expected = 6 + count * 16;
  for (const [index, { size, offset }] of Array.from({ length: count }, (_, n) => ({
    size: data.readUInt32LE(14 + n * 16), offset: data.readUInt32LE(18 + n * 16),
  })).sort((a, b) => a.offset - b.offset).entries()) {
    assert.equal(offset, expected, `${file}: unexpected bytes between ICO images`);
    expected += size;
    assert.ok(expected <= data.length, `${file}: incomplete ICO image`);
    checkChunks(`${file} frame ${index + 1}`, data.subarray(offset, expected), true);
  }
  assert.equal(expected, data.length, `${file}: bytes after ICO images`);
}

const checks = {
  '.png': (name, data) => checkChunks(name, data, true),
  '.webp': (name, data) => checkChunks(name, data, false),
  '.jpg': checkJpeg,
  '.jpeg': checkJpeg,
  '.ico': checkIco,
};

test('image privacy checks reject a JPEG application block and a WebP metadata chunk', () => {
  assert.throws(() => checkJpeg('test', Buffer.from('ffd8ffe10002ffd9', 'hex')), /application metadata/);
  assert.throws(() => checkChunks('test', Buffer.from('524946460c000000574542504558494600000000', 'hex'), false), /unexpected chunk EXIF/);
});

test('every public image contains image data only', () => {
  const files = readdirSync('public', { recursive: true, withFileTypes: true }).filter(entry => entry.isFile());
  const images = files.filter(({ name }) => /\.(?:avif|gif|ico|jpe?g|png|svg|tiff?|webp)$/i.test(name));
  assert.ok(images.length > 0);
  for (const file of images) {
    const name = join(file.parentPath, file.name);
    const check = checks[extname(name).toLowerCase()];
    assert.ok(check, `No metadata verification defined for ${name}`);
    check(name, readFileSync(name));
  }
});
