import fs from 'fs';
import path from 'path';

const urls = [
  "https://www.instagram.com/reel/DMOC7icBaV1/?igsh=MTNjNnhxdjh3dHpubA==",
  "https://www.instagram.com/reel/DJheZrXBQbJ/?igsh=MWNneW5ya3Vtc3F5Yg==",
  "https://www.instagram.com/reel/DFApZB4PkGg/?igsh=MW04dGZ0Z2p6Zzg4eg==",
  "https://www.instagram.com/p/DEQRbbHBEB9/?igsh=bHA4bXYydm13OHN2",
  "https://www.instagram.com/reel/DEPFgMTv7yj/?igsh=MWN6azk5YTFkNGIzaQ=="
];

const dir = './public/instagram';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

async function fetchOg() {
  for (let i = 0; i < urls.length; i++) {
    const url = urls[i];
    try {
      const response = await fetch(`https://api.microlink.io?url=${encodeURIComponent(url)}`);
      const data = await response.json();
      const imageUrl = data.data?.image?.url;
      if (imageUrl) {
        const imageRes = await fetch(imageUrl);
        const buffer = await imageRes.arrayBuffer();
        fs.writeFileSync(path.join(dir, `ig-${i + 1}.jpg`), Buffer.from(buffer));
        console.log(`Saved ig-${i + 1}.jpg`);
      }
    } catch (e) {
      console.error("Failed for", url, e.message);
    }
  }
}

fetchOg();
