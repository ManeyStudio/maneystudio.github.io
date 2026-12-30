// Share buttons. Our own small script, nothing from other servers, nothing is counted or saved.
// Without it the plain links still work. With it: phones and Macs open their own share sheet, and "Copy link" copies the address.
// Regions where the iOS App Store release is not listed (EU-27 + outermost territories, mainland China, Vietnam).
const NO_APP_STORE_REGIONS = new Set('AT BE BG CY CZ DE DK EE ES FI FR GF GP GR HR HU IE IT LT LU LV MQ MT NL PL PT RE RO SE SI SK YT AX CN VN'.split(' '));
const NO_APP_STORE_ZONES = new Set((
  'Europe/Vienna Europe/Brussels Europe/Sofia Asia/Nicosia Europe/Nicosia Asia/Famagusta Europe/Prague ' +
  'Europe/Berlin Europe/Busingen Europe/Copenhagen Europe/Tallinn Europe/Madrid Atlantic/Canary Africa/Ceuta ' +
  'Europe/Helsinki Europe/Mariehamn Europe/Paris America/Guadeloupe America/Martinique America/Cayenne ' +
  'Indian/Reunion Indian/Mayotte Europe/Athens Europe/Zagreb Europe/Budapest Europe/Dublin Eire Europe/Rome ' +
  'Europe/Vilnius Europe/Luxembourg Europe/Riga Europe/Malta Europe/Amsterdam Europe/Warsaw Poland ' +
  'Europe/Lisbon Atlantic/Madeira Atlantic/Azores Portugal Europe/Bucharest Europe/Stockholm Europe/Ljubljana ' +
  'Europe/Bratislava Asia/Shanghai Asia/Urumqi Asia/Chongqing Asia/Chungking Asia/Harbin Asia/Kashgar PRC ' +
  'Asia/Ho_Chi_Minh Asia/Saigon'
).split(' '));
function isIOSDevice() {
  return /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
function hasAppStoreHere() {
  const fmt = Intl.DateTimeFormat().resolvedOptions();
  if (NO_APP_STORE_ZONES.has(fmt.timeZone || '')) return false;
  const regionOf = (tag) => {
    if (!tag) return '';
    try { if (Intl.Locale) return new Intl.Locale(tag).region?.toUpperCase() ?? ''; } catch {}
    return tag.match(/[-_]([A-Za-z]{2})(?:[-_]|$)/)?.[1]?.toUpperCase() ?? '';
  };
  const region = regionOf(fmt.locale) || regionOf(navigator.language);
  return !NO_APP_STORE_REGIONS.has(region);
}
const useAppStore = isIOSDevice() && hasAppStoreHere();

for (const box of document.querySelectorAll('.share')) {
  const { title, text, url, iosUrl, webUrl } = box.dataset;
  const target = iosUrl && webUrl ? (useAppStore ? iosUrl : webUrl) : url;
  const copied = box.dataset.copy || target;
  if (target !== url) {
    const from = encodeURIComponent(url), to = encodeURIComponent(target);
    for (const link of box.querySelectorAll('a')) link.href = link.href.replaceAll(from, to);
  }
  const native = box.querySelector('.share-native'), copy = box.querySelector('.share-copy');
  if (navigator.share) {
    native.hidden = false;
    for (const link of box.querySelectorAll('a')) link.hidden = true;
    native.addEventListener('click', () => navigator.share({ title, text, url: target }).catch(() => {}));
  }
  if (navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', () => navigator.clipboard.writeText(copied).then(() => {
      copy.textContent = 'Copied'; setTimeout(() => { copy.textContent = 'Copy link'; }, 2000);
    }, () => {}));
  }
}
