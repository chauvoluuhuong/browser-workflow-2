// Attachments: saved from the extension in pieces, named in wait_for_user's answer, read back by read_attachment
// (image as image content, PDF as text, text in parts), cleaned after 7 days.
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, statSync, utimesSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { describeAttachments, pruneAttachments, readAttachment, safeName, saveAttachments, TEXT_MAX } from '../src/attachments.js';
import { describeAction, waitForUser } from '../src/tools/waitForUser.js';
import { LinkError } from '../src/link.js';
import { makePdf } from './support/pdf.js';

/** A fake extension holding files, answering attachments.read in pieces of `piece` bytes. */
function extensionWith(files, piece = 7) {
  const calls = [];
  return {
    calls,
    async call(method, params) {
      calls.push({ method, params });
      assert.equal(method, 'attachments.read');
      const f = files[params.id];
      if (!f) throw new LinkError('not_found', 'No such attachment.');
      const offset = params.offset ?? 0;
      const data = f.bytes.subarray(offset, offset + piece);
      return { id: params.id, name: f.name, type: f.type, size: f.bytes.length, offset, data: data.toString('base64'), done: offset + data.length >= f.bytes.length };
    },
  };
}

const tmp = () => mkdtempSync(path.join(os.tmpdir(), 'bw2-att-'));

test('safe names keep the file name and drop folders and odd characters', () => {
  assert.equal(safeName('CV_Huong.pdf'), 'CV_Huong.pdf');
  assert.equal(safeName('../../etc/passwd'), 'passwd');
  assert.equal(safeName('a\\b\\c:d?.txt'), 'c_d_.txt');
  assert.equal(safeName('...'), 'file');
  assert.equal(safeName(`${'x'.repeat(300)}.json`).length, 120);
  assert.match(safeName(`${'x'.repeat(300)}.json`), /\.json$/);
});

test('saves each file in pieces under <dir>/<id>/<name>, readable only by the user, once', async () => {
  const dir = tmp();
  const bytes = Buffer.from('month,code\n2026-11,0103\n2026-12,0104\n');
  const ext = extensionWith({ a1: { name: 'data.csv', type: 'text/csv', bytes } });
  const saved = await saveAttachments(ext, [{ id: 'a1', name: 'data.csv', type: 'text/csv', size: bytes.length }], { dir });
  assert.equal(saved.length, 1);
  assert.equal(saved[0].path, path.join(dir, 'a1', 'data.csv'));
  assert.deepEqual(readFileSync(saved[0].path), bytes);
  assert.equal(statSync(saved[0].path).mode & 0o777, 0o600);
  assert.ok(ext.calls.length > 3, 'read in pieces');
  const again = await saveAttachments(ext, [{ id: 'a1', name: 'data.csv', type: 'text/csv', size: bytes.length }], { dir });
  assert.equal(again[0].path, saved[0].path);
  assert.equal(ext.calls.length, Math.ceil(bytes.length / 7), 'not read again');
});

test('a file the extension no longer has, a bad id or one too large is named with why', async () => {
  const dir = tmp();
  const saved = await saveAttachments(extensionWith({}), [
    { id: 'gone', name: 'cv.pdf', type: 'application/pdf', size: 10 },
    { id: '../x', name: 'x', type: 'text/plain', size: 1 },
    { id: 'big', name: 'big.pdf', type: 'application/pdf', size: 21 * 1024 * 1024 },
  ], { dir });
  assert.match(saved[0].error, /no longer in Chrome/);
  assert.match(saved[1].error, /not a valid/);
  assert.match(saved[2].error, /larger than 20 MB/);
  assert.equal(existsSync(path.join(dir, 'gone')), false);
});

test('wait_for_user saves a chat message\'s files and names them with their paths and ids', async () => {
  const listeners = new Set();
  const link = { open: async () => {}, on: (n, fn) => { listeners.add(fn); return () => listeners.delete(fn); } };
  const dir = tmp();
  const ext = extensionWith({ cv1: { name: 'CV.pdf', type: 'application/pdf', bytes: makePdf(['Jane Doe']) } }, 512 * 1024);
  const p = waitForUser(link, { minutes: 1 }, {}, { saveAttachments: (refs) => saveAttachments(ext, refs, { dir }) });
  await new Promise((r) => setTimeout(r, 10));
  listeners.forEach((f) => f({ kind: 'chat', text: 'make a workflow for this CV', attachments: [{ id: 'cv1', name: 'CV.pdf', type: 'application/pdf', size: 600 }] }));
  const r = await p;
  assert.match(r.text, /^The user wrote in the Browser Workflow side panel's chat: "make a workflow for this CV"\. They attached a file: "CV\.pdf" \(PDF, \d+ B\) saved at .*cv1\/CV\.pdf, attachment id cv1\. Read each one/);
  assert.match(r.text, /read_attachment\(\{ id \}\)/);
  assert.match(r.text, /Do what they ask, then call wait_for_user/);
});

test('a chat message with no files reads as before', () => {
  assert.equal(describeAction({ kind: 'chat', text: 'hi' }), 'The user wrote in the Browser Workflow side panel\'s chat: "hi". Do what they ask, then call wait_for_user with your short answer to them in reply, to show it in the side panel and keep listening.');
  assert.equal(describeAttachments([]), '');
});

test('read_attachment: a PDF as its text, by page', async () => {
  const dir = tmp();
  await saveAttachments(extensionWith({ p1: { name: 'cv.pdf', type: 'application/pdf', bytes: makePdf(['Jane Doe - Senior Engineer', 'Skills: TypeScript']) } }, 4096), [{ id: 'p1', name: 'cv.pdf', type: 'application/pdf', size: 1 }], { dir });
  const r = await readAttachment({ id: 'p1' }, { dir });
  assert.equal(r.isError, undefined);
  assert.match(r.content[0].text, /"cv\.pdf" \(PDF, .*\), saved at .* 1 page\./);
  assert.match(r.content[0].text, /--- page 1 ---\nJane Doe - Senior Engineer\nSkills: TypeScript/);
});

test('read_attachment: an image as image content; text in parts with offset', async () => {
  const dir = tmp();
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
  const long = Buffer.from('ab'.repeat(TEXT_MAX));
  await saveAttachments(extensionWith({ i1: { name: 'shot.png', type: 'image/png', bytes: png }, t1: { name: 'notes.txt', type: 'text/plain', bytes: long } }, 1 << 20), [
    { id: 'i1', name: 'shot.png', type: 'image/png', size: png.length },
    { id: 't1', name: 'notes.txt', type: 'text/plain', size: long.length },
  ], { dir });
  const img = await readAttachment({ id: 'i1' }, { dir });
  assert.equal(img.content[1].type, 'image');
  assert.equal(img.content[1].mimeType, 'image/png');
  assert.equal(img.content[1].data, png.toString('base64'));
  const t = await readAttachment({ id: 't1' }, { dir });
  assert.match(t.content[0].text, new RegExp(`characters 0–${TEXT_MAX} of ${TEXT_MAX * 2}: call read_attachment again with offset ${TEXT_MAX}`));
  const rest = await readAttachment({ id: 't1', offset: TEXT_MAX }, { dir });
  assert.doesNotMatch(rest.content[0].text, /call read_attachment again/);
  const gone = await readAttachment({ id: 'nope' }, { dir });
  assert.equal(gone.isError, true);
  assert.match(gone.content[0].text, /kept 7 days/);
});

test('folders older than 7 days are deleted', () => {
  const dir = tmp();
  for (const id of ['old', 'new']) { mkdirSync(path.join(dir, id)); writeFileSync(path.join(dir, id, 'meta.json'), '{}'); }
  const old = (Date.now() - 8 * 24 * 60 * 60_000) / 1000;
  utimesSync(path.join(dir, 'old'), old, old);
  assert.equal(pruneAttachments(dir), 1);
  assert.equal(existsSync(path.join(dir, 'old')), false);
  assert.equal(existsSync(path.join(dir, 'new')), true);
});

// Files as run inputs: a path Claude names goes to the extension; a file the run form kept is fetched on first read.
test('withFileRefs saves a { path } value here and sends it to the extension in order', async () => {
  const dir = tmp();
  const src = path.join(tmp(), 'CV.pdf');
  const bytes = Buffer.alloc(1_200_000, 7);
  writeFileSync(src, bytes);
  const { withFileRefs, PIECE_PUT } = await import('../src/attachments.js');
  const got = [];
  const link = { async call(method, params) { got.push({ method, params }); return { ok: true }; } };
  const out = await withFileRefs(link, { cv: { path: src }, keywords: 'node', other: { id: 'x', name: 'a' } }, { dir });
  assert.equal(out.keywords, 'node');
  assert.deepEqual(out.other, { id: 'x', name: 'a' });
  assert.equal(out.cv.name, 'CV.pdf');
  assert.equal(out.cv.type, 'application/pdf');
  assert.equal(out.cv.size, bytes.length);
  assert.ok(existsSync(out.cv.path));
  assert.deepEqual(got.map((g) => [g.method, g.params.offset, g.params.last]), [['attachments.put', 0, false], ['attachments.put', PIECE_PUT, false], ['attachments.put', 2 * PIECE_PUT, true]]);
  assert.equal(Buffer.concat(got.map((g) => Buffer.from(g.params.data, 'base64'))).length, bytes.length);
  // read_attachment reads it from here.
  const r = await readAttachment({ id: out.cv.id }, { dir });
  assert.match(r.content[0].text, /"CV\.pdf"/);
  await assert.rejects(withFileRefs(link, { cv: { path: 'relative/file.pdf' } }, { dir }), /must be absolute/);
  await assert.rejects(withFileRefs(link, { cv: { path: '/no/such/file.pdf' } }, { dir }), /No file at/);
});

test('fetchAttachment saves a file the extension keeps (the run form\'s), once', async () => {
  const dir = tmp();
  const { fetchAttachment } = await import('../src/attachments.js');
  const ext = extensionWith({ f1: { name: 'cv.txt', type: 'text/plain', bytes: Buffer.from('Node.js, TypeScript, 8 years') } }, 5);
  const saved = await fetchAttachment(ext, 'f1', { dir });
  assert.equal(readFileSync(saved.path, 'utf8'), 'Node.js, TypeScript, 8 years');
  const n = ext.calls.length;
  await fetchAttachment(ext, 'f1', { dir });
  assert.equal(ext.calls.length, n);
  await assert.rejects(fetchAttachment(ext, 'nope', { dir }), /No such attachment/);
});
