const COLORS = ['#FF6B6B','#4ECDC4','#45B7D1','#96CEB4','#FFEAA7','#DDA0DD','#98D8C8','#F7DC6F','#BB8FCE','#85C1E9','#F8C471','#82E0AA'];

let currentRotation = 0;

function drawWheel(items, rotation = 0) {
  const canvas = document.getElementById('wheel');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const displaySize = 600;
  canvas.width = displaySize * dpr;
  canvas.height = displaySize * dpr;
  canvas.style.width = displaySize + 'px';
  canvas.style.height = displaySize + 'px';
  ctx.scale(dpr, dpr);

  const centerX = displaySize / 2;
  const centerY = displaySize / 2;
  const radius = 280;

  ctx.clearRect(0, 0, displaySize, displaySize);

  if (items.length === 0) {
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.fillStyle = '#e0e0e0';
    ctx.fill();
    ctx.fillStyle = '#999';
    ctx.font = '20px sans-serif';
    ctx.textAlign = 'center';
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
    ctx.fillStyle = '#333';
    const fontSize = items.length > 12 ? 12 : items.length > 8 ? 14 : 16;
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.fillText(item, radius - 25, 6);
    ctx.restore();
  });

  ctx.restore();

  ctx.beginPath();
  ctx.arc(centerX, centerY, 25, 0, 2 * Math.PI);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.strokeStyle = '#ddd';
  ctx.lineWidth = 3;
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
