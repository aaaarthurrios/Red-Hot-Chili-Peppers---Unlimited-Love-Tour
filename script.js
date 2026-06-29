const RHCP_ALBUMS = [
  '68bee70d-b425-3813-aca7-dd7b912c3d11', // Blood Sugar Sex Magik
  'ca5dfcc3-83fb-3eee-9061-c27296b77b2c', // Californication
  'bbf6eaa8-1340-35c8-9599-34056896ebab', // By the Way
  '19181d75-deda-366e-ace5-622293be9ef0', // Stadium Arcadium
  'c9ffebc3-0e00-4ba7-bef6-980c98d623b6', // I'm with You
  '0580e402-e6e8-4b5b-894a-399a10c63adb'  // Unlimited Love
];

const RHCP_MEMBERS = [
  { id: 'p0', wiki: 'Anthony Kiedis' },
  { id: 'p1', wiki: 'Flea (musician)' },
  { id: 'p2', wiki: 'John Frusciante' },
  { id: 'p3', wiki: 'Chad Smith' }
];

async function getCover(mbid) {
  const res = await fetch(`https://coverartarchive.org/release-group/${mbid}`, {
    headers: { Accept: 'application/json' }
  });
  if (!res.ok) return null;
  const d = await res.json();
  const front = d.images && d.images.find(i => i.front);
  if (!front) return null;
  return front.thumbnails['500'] || front.thumbnails.small || front.image;
}

async function getWikiThumb(title) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=pageimages&format=json&pithumbsize=500&origin=*`;
  const res = await fetch(url);
  const d = await res.json();
  const page = Object.values(d.query.pages)[0];
  return page.thumbnail ? page.thumbnail.source : null;
}

function placeImg(id, src) {
  const el = document.getElementById(id);
  if (!el || !src) return;
  const img = document.createElement('img');
  img.src = src;
  img.onload = () => { el.innerHTML = ''; el.appendChild(img); };
  img.onerror = () => { };
}

(async () => {
  for (let i = 0; i < RHCP_ALBUMS.length; i++) {
    getCover(RHCP_ALBUMS[i])
      .then(src => { if (src) placeImg('r' + i, src); })
      .catch(() => { });
  }
  for (const m of RHCP_MEMBERS) {
    getWikiThumb(m.wiki)
      .then(src => { if (src) placeImg(m.id, src); })
      .catch(() => { });
  }
})();
