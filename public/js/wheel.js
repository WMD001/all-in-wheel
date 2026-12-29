const COLORS = ['#FF6B6B','#4ECDC4','#45B7D1','#96CEB4','#FFEAA7','#DDA0DD','#98D8C8','#F7DC6F','#BB8FCE','#85C1E9','#F8C471','#82E0AA'];

let currentRotation = 0;

function drawWheel(items, rotation = currentRotation) {
  const canvas = document.getElementById('wheel');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  // 跟随容器实际尺寸，避免写死内联宽高导致小屏溢出
  const displaySize = Math.max(120, Math.round(canvas.parentElement.getBoundingClientRect().width || 300));
  const pixelSize = Math.round(displaySize * dpr);
  if (canvas.width !== pixelSize || canvas.height !== pixelSize) {
    canvas.width = pixelSize;
    canvas.height = pixelSize;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const scale = displaySize / 600;
  const centerX = displaySize / 2;
  const centerY = displaySize / 2;
  const radius = displaySize / 2 - 20 * Math.max(0.6, scale);

  ctx.clearRect(0, 0, displaySize, displaySize);

  if (items.length === 0) {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = '#e0e0e0';
    ctx.fill();
    ctx.fillStyle = '#999';
    ctx.font = `${Math.max(13, Math.round(20 * Math.max(0.7, scale)))}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('请添加选项', centerX, centerY);
    return;
  }

  const sliceAngle = (2 * Math.PI) / items.length;

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.rotate(rotation);

  items.forEach((item, i) => {
    const startAngle = i * sliceAngle;
    const endAngle = startAngle + sliceAngle;

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = COLORS[i % COLORS.length];
    ctx.fill();

    ctx.save();
    ctx.rotate(startAngle + sliceAngle / 2);
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#333';
    const baseFontSize = items.length > 12 ? 12 : items.length > 8 ? 14 : 16;
    const fontSize = Math.max(10, Math.round(baseFontSize * Math.max(0.72, scale)));
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.fillText(item, radius - Math.max(8, 25 * scale), 0);
    ctx.restore();
  });

  ctx.restore();

  const centerRadius = Math.max(10, 25 * scale);
  ctx.beginPath();
  ctx.arc(centerX, centerY, centerRadius, 0, 2 * Math.PI);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.strokeStyle = '#ddd';
  ctx.lineWidth = Math.max(1.5, 3 * scale);
  ctx.stroke();
}

function spinWheel(items, onComplete) {
  return new Promise((resolve) => {
    const spinAngle = Math.PI * 2 * (5 + Math.random() * 5);
    const duration = 4000;
    const startTime = performance.now();
    const startRotation = currentRotation;

    function animate(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      currentRotation = startRotation + spinAngle * eased;
      drawWheel(items, currentRotation);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        const sliceAngle = (2 * Math.PI) / items.length;
        const angle = ((-Math.PI / 2 - currentRotation) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const winnerIndex = Math.floor(angle / sliceAngle) % items.length;
        resolve(items[winnerIndex]);
      }
    }

    requestAnimationFrame(animate);
  });
}

function getRotation() {
  return currentRotation;
}
