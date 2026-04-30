const urls = [
  "https://www.instagram.com/reel/DMOC7icBaV1/?igsh=MTNjNnhxdjh3dHpubA==",
  "https://www.instagram.com/reel/DJheZrXBQbJ/?igsh=MWNneW5ya3Vtc3F5Yg==",
  "https://www.instagram.com/reel/DFApZB4PkGg/?igsh=MW04dGZ0Z2p6Zzg4eg==",
  "https://www.instagram.com/p/DEQRbbHBEB9/?igsh=bHA4bXYydm13OHN2",
  "https://www.instagram.com/reel/DEPFgMTv7yj/?igsh=MWN6azk5YTFkNGIzaQ=="
];

async function fetchOg() {
  for (const url of urls) {
    try {
      // Using Microlink's free public API to extract meta tags
      const response = await fetch(`https://api.microlink.io?url=${encodeURIComponent(url)}`);
      const data = await response.json();
      console.log(url, "=>", data.data?.image?.url || "No image");
    } catch (e) {
      console.error("Failed for", url, e.message);
    }
  }
}

fetchOg();
