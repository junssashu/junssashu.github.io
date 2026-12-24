// The demo never opens the visitor's camera: the scanner is given a drawn shop counter with the shop's QR code on it.
(() => {
  const code = new Image();
  code.src = 'shop-qr.png';
  const SIZE = 220;
  const TOP = 290;
  const media = navigator.mediaDevices || {};
  media.getUserMedia = async () => {
    await code.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 390;
    canvas.height = 844;
    const pen = canvas.getContext('2d');
    const start = Date.now();
    const draw = () => {
      const seconds = (Date.now() - start) / 1000;
      const focus = Math.max(0, Math.min(1, (seconds - 1.2) / 2.6));
      const left = (canvas.width - SIZE) / 2;
      pen.fillStyle = '#6b4f3a';
      pen.fillRect(0, 0, canvas.width, canvas.height);
      pen.fillStyle = '#7d5d44';
      for (let y = 0; y < canvas.height; y += 60) pen.fillRect(0, y, canvas.width, 28);
      if (seconds < 1) return;
      pen.filter = `blur(${14 * (1 - focus)}px)`;
      pen.fillStyle = '#fff';
      pen.fillRect(left - 14, TOP - 14, SIZE + 28, SIZE + 28);
      pen.drawImage(code, left, TOP, SIZE, SIZE);
      pen.filter = 'none';
    };
    draw();
    const stream = canvas.captureStream(20);
    const timer = setInterval(() => {
      if (stream.getTracks().every((track) => track.readyState === 'ended')) clearInterval(timer);
      else draw();
    }, 60);
    return stream;
  };
  if (!navigator.mediaDevices) Object.defineProperty(navigator, 'mediaDevices', { value: media });
})();
