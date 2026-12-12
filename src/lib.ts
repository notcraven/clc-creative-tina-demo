import chrome from './layouts/chrome.json';
import banner from '../content/settings/banner.json';

export const BASE_URL = 'https://notcraven.github.io/clc-creative-tina-demo/';
export const site = { chrome, banner };

export function fmtDate(d: Date) {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
