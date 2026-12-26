// The place for an ad beside the app and the pages. Until Google AdSense is set up, Chessini advertises itself there.
// To switch AdSense on: fill in both numbers (AdSense > Ads > By ad unit > Display) and set up a consent message for
// the European Union in AdSense > Privacy & messaging, which Google then shows by itself.
const ADSENSE = { client: '', slot: '' }; // e.g. client: 'ca-pub-1234567890123456', slot: '1234567890'

window.chessiniAds = {
  draw(lang) {
    const boxes = [...document.querySelectorAll('#side, .ad-place')].filter((b) => b.offsetParent !== null);
    for (const box of boxes) {
      if (ADSENSE.client && ADSENSE.slot) this.google(box);
      else this.own(box, lang === 'pl');
    }
  },
  google(box) {
    if (box.firstElementChild) return;
    if (!document.querySelector('script[data-adsense]')) {
      const s = document.createElement('script');
      s.async = true;
      s.dataset.adsense = '';
      s.crossOrigin = 'anonymous';
      s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE.client}`;
      document.head.append(s);
    }
    const ad = document.createElement('ins');
    ad.className = 'adsbygoogle';
    ad.style.cssText = `display:inline-block;width:${box.clientWidth >= 300 ? 300 : 160}px;height:600px`;
    ad.dataset.adClient = ADSENSE.client;
    ad.dataset.adSlot = ADSENSE.slot;
    box.append(ad);
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  },
  own(box, pl) {
    const a = document.createElement('a');
    a.className = `ad own ${pl ? 'pl' : 'en'}`;
    a.target = '_blank';
    a.rel = 'noopener';
    a.href = 'https://play.google.com/store/apps/details?id=pl.chessini.app&referrer=utm_source%3Dstrona%26utm_medium%3Dbaner';
    a.innerHTML = `<i><img src="/app/icons/Icon-192.png" alt="" width="44" height="44">Chessini</i><b>${pl ? 'Weź szachy ze sobą' : 'Take chess with you'}</b>
      <span>${pl ? 'Chessini na Androida działa też bez internetu.' : 'Chessini for Android works offline too.'}</span>
      <em>${pl ? 'Pobierz za darmo' : 'Get it free'}</em>`;
    box.replaceChildren(a);
  },
};
