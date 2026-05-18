const FAVICON_COLORS = [
  "#F5C842",
  "#F57DB0",
  "#7EC8E3",
  "#78C99A",
  "#6EA8D8",
  "#F5904A",
  "#B07EC8",
  "#E86060",
];

function faviconSvg(color) {
  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">',
    `<circle cx="32" cy="32" r="24" fill="${color}" />`,
    "</svg>",
  ].join("");
}

function setAnimatedFavicon(color) {
  let link = document.querySelector('link[rel="icon"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }

  link.type = "image/svg+xml";
  link.href = `data:image/svg+xml,${encodeURIComponent(faviconSvg(color))}`;
}

let faviconIndex = 0;
setAnimatedFavicon(FAVICON_COLORS[faviconIndex]);

window.setInterval(() => {
  faviconIndex = (faviconIndex + 1) % FAVICON_COLORS.length;
  setAnimatedFavicon(FAVICON_COLORS[faviconIndex]);
}, 240);
