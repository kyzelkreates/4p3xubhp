#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require(process.env.JSDOM_PATH || 'jsdom');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const script = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const dom = new JSDOM(html, {
  url: 'https://showcase.example/index.html',
  runScripts: 'outside-only',
  pretendToBeVisual: true
});
const { window } = dom;
const { document } = window;

window.matchMedia = () => ({ matches: true, addEventListener() {}, removeEventListener() {} });
window.IntersectionObserver = class {
  constructor(callback) { this.callback = callback; }
  observe(element) { this.callback([{ target: element, isIntersecting: true }]); }
  unobserve() {}
  disconnect() {}
};
window.HTMLElement.prototype.scrollIntoView = function scrollIntoView() {};
window.HTMLElement.prototype.setPointerCapture = function setPointerCapture() {};
window.HTMLElement.prototype.animate = function animate() { return { cancel() {} }; };
window.HTMLDialogElement.prototype.showModal = function showModal() { this.open = true; };
window.HTMLDialogElement.prototype.close = function close() { this.open = false; };
window.SpeechSynthesisUtterance = class SpeechSynthesisUtterance {
  constructor(text) { this.text = text; }
};
window.speechSynthesis = { cancel() {}, getVoices: () => [], speak() {} };
Object.defineProperty(window.navigator, 'serviceWorker', {
  configurable: true,
  value: { register: async () => ({ scope: '/' }) }
});

const click = selector => {
  const element = document.querySelector(selector);
  assert.ok(element, `Missing click target: ${selector}`);
  element.click();
  return element;
};
const input = (selector, value) => {
  const element = document.querySelector(selector);
  assert.ok(element, `Missing input: ${selector}`);
  element.value = String(value);
  element.dispatchEvent(new window.Event('input', { bubbles: true }));
};
const text = selector => document.querySelector(selector)?.textContent.trim();

window.eval(script);
const ready = document.readyState === 'loading'
  ? new Promise(resolve => document.addEventListener('DOMContentLoaded', resolve, { once: true }))
  : Promise.resolve();

(async () => {
  await ready;
  assert.equal(text('#component-number'), 'H01');
  assert.equal(document.querySelectorAll('#component-strip .component-chip').length, 10);
  assert.equal(text('#sheet-number'), 'DWG H-001');
  assert.equal(document.querySelectorAll('#evidence-body tr').length, 12);

  click('[data-product-select="buds"]');
  assert.equal(text('#component-number'), 'B01');
  assert.equal(document.querySelectorAll('#component-strip .component-chip').length, 10);
  assert.match(document.querySelector('#twin-render img').src, /learning-buds\.png$/);

  click('[data-view="exploded"]');
  assert.ok(document.querySelector('#twin-render svg.exploded'));
  assert.equal(text('#twin-state-label'), 'R1 / EXPLODED');
  click('#xray-toggle');
  assert.equal(document.querySelector('#xray-toggle').getAttribute('aria-pressed'), 'true');
  click('#component-strip [data-component="B08"]');
  assert.equal(text('#component-name'), 'Rugged Charging Case');
  click('#rotate-right');
  assert.equal(text('#view-angle'), 'Y 18°');

  input('#drop-height', 2);
  input('#drop-mass', 0.245);
  input('#stop-distance', 3);
  assert.equal(text('#energy-result'), '4.81 J');
  assert.equal(text('#release-result'), 'RELEASE MAY TRIGGER');

  click('[data-lab="audio-lab"]');
  assert.equal(document.querySelector('#audio-lab').hidden, false);
  input('#sound-level', 85);
  input('#session-minutes', 240);
  input('#days-week', 7);
  assert.equal(text('#weekly-hours'), '28.0 h');
  assert.equal(text('#dose-state'), 'REFERENCE EXCEEDED');

  click('[data-lab="battery-lab"]');
  input('#battery-capacity', 800);
  input('#system-power', 80);
  input('#derating', 85);
  assert.equal(text('#runtime-result-large'), '31.4');
  assert.equal(text('#runtime-state'), 'TARGET MET');

  click('.arch-node[data-module="agent"]');
  assert.equal(text('#module-name'), '4P3X AI™ Safety Agent');
  click('.state-button[data-event="lesson"]');
  assert.match(text('#event-log'), /denied: no authenticated accessory session/i);
  click('.state-button[data-event="pair"]');
  click('.state-button[data-event="lesson"]');
  assert.match(text('#event-log'), /VexSpark™ lesson routed through calibrated limiter/);
  click('.state-button[data-event="release"]');
  assert.match(text('#event-log'), /audio muted and reconnection required/i);
  click('.state-button[data-event="reattach"]');
  await new Promise(resolve => window.setTimeout(resolve, 550));
  assert.match(text('#event-log'), /Reconnection check passed/);

  click('[data-blueprint="case"]');
  assert.equal(text('#sheet-number'), 'DWG B-030');
  assert.ok(document.querySelector('#blueprint-canvas .blueprint-svg'));

  click('[data-gallery="family"]');
  assert.equal(document.querySelector('#image-dialog').open, true);
  assert.match(document.querySelector('#dialog-image').alt, /full rugged learning audio family/i);
  click('#image-dialog .dialog-close');
  assert.equal(document.querySelector('#image-dialog').open, false);

  click('#contrast-toggle');
  assert.ok(document.body.classList.contains('high-contrast'));
  click('.nav-toggle');
  assert.ok(document.querySelector('#primary-nav').classList.contains('open'));
  click('#guided-tour');
  assert.equal(document.querySelector('#tour-dialog').open, true);
  assert.equal(text('#tour-step-label'), 'GUIDED TOUR · 1 OF 5');

  console.log('DOM QA PASS: product twin, calculations, safety events, blueprints, gallery and accessibility controls');
  dom.window.close();
})().catch(error => {
  console.error(error.stack || error);
  dom.window.close();
  process.exitCode = 1;
});
