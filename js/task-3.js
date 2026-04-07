function pixelToNumber(valuePixel) {
  if (valuePixel.endsWith('px')) {
    return Number(valuePixel.slice(0, -2));
  } else {
    console.log(`Wrong value: ${valuePixel}`);
    return 0;
  }
}

function getElementWidth(content, padding, border) {
  return pixelToNumber(content) + 2 * pixelToNumber(padding) + 2 * pixelToNumber(border);
}

console.log(getElementWidth('50px', '8px', '4px')); // 74
console.log(getElementWidth('60px', '12px', '8.5px')); // 101
console.log(getElementWidth('200px', '0px', '0px')); // 200
