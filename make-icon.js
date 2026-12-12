const fs = require("fs");

(async () => {
  const { default: pngToIco } = await import("png-to-ico");
  try {
    const buf = await pngToIco("icon.png");
    fs.writeFileSync("icon.ico", buf);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
