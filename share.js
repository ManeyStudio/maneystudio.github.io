// Share buttons. Our own small script, nothing from other servers, nothing is counted or saved.
// Without it the plain links still work. With it: phones and Macs open their own share sheet, and "Copy link" copies the address.
for (const box of document.querySelectorAll('.share')) {
  const { title, text, url } = box.dataset, copied = box.dataset.copy || url; // FLEX OFF copies its App Store link
  const native = box.querySelector('.share-native'), copy = box.querySelector('.share-copy');
  if (navigator.share) {
    native.hidden = false;
    for (const link of box.querySelectorAll('a')) link.hidden = true;
    native.addEventListener('click', () => navigator.share({ title, text, url }).catch(() => {}));
  }
  if (navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', () => navigator.clipboard.writeText(copied).then(() => {
      copy.textContent = 'Copied'; setTimeout(() => { copy.textContent = 'Copy link'; }, 2000);
    }, () => {}));
  }
}
