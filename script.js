const acceptBtn = document.getElementById('accept');
const rejectBtn = document.getElementById('reject');
const emoji = document.querySelector('.emoji');

// 接受按钮逻辑
acceptBtn.addEventListener('click', () => {
  alert('恭喜你选择叫爹爹');
  emoji.textContent = '😀';
  emoji.style.transform = 'scale(1.2)';
  setTimeout(() => {
    emoji.style.transform = 'scale(1)';
  }, 300);
  acceptBtn.disabled = true;
  rejectBtn.disabled = true;
});

// 拒绝按钮逻辑：强制限制在可见区域内
rejectBtn.addEventListener('click', () => {
  rejectBtn.classList.add('moved');

  // 动态获取当前窗口可视区域尺寸（排除滚动条）
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;

  // 动态获取按钮实际渲染后的尺寸（避免样式计算误差）
  const btnRect = rejectBtn.getBoundingClientRect();
  const btnWidth = btnRect.width;
  const btnHeight = btnRect.height;

  // 计算安全移动范围（距离边缘至少20px，确保完全可见）
  const safeMargin = 20;
  const minX = safeMargin;
  const maxX = viewportWidth - btnWidth - safeMargin;
  const minY = safeMargin;
  const maxY = viewportHeight - btnHeight - safeMargin;

  // 生成随机位置（强制在安全范围内）
  let randomX = Math.floor(minX + Math.random() * (maxX - minX));
  let randomY = Math.floor(minY + Math.random() * (maxY - minY));

  // 双重保险：如果计算有误，强制拉回可见区域
  if (randomX < minX) randomX = minX;
  if (randomX > maxX) randomX = maxX;
  if (randomY < minY) randomY = minY;
  if (randomY > maxY) randomY = maxY;

  // 应用位置（使用视口坐标，不受页面滚动影响）
  rejectBtn.style.left = `${randomX}px`;
  rejectBtn.style.top = `${randomY}px`;
});

// 监听窗口大小变化，防止窗口缩放后按钮超出范围
window.addEventListener('resize', () => {
  if (rejectBtn.classList.contains('moved')) {
    // 窗口变化时，自动调整按钮位置到安全区域
    const btnRect = rejectBtn.getBoundingClientRect();
    const btnWidth = btnRect.width;
    const btnHeight = btnRect.height;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const safeMargin = 20;

    let currentX = parseFloat(rejectBtn.style.left);
    let currentY = parseFloat(rejectBtn.style.top);

    // 调整X坐标
    if (currentX < safeMargin) currentX = safeMargin;
    if (currentX > viewportWidth - btnWidth - safeMargin) {
      currentX = viewportWidth - btnWidth - safeMargin;
    }

    // 调整Y坐标
    if (currentY < safeMargin) currentY = safeMargin;
    if (currentY > viewportHeight - btnHeight - safeMargin) {
      currentY = viewportHeight - btnHeight - safeMargin;
    }

    rejectBtn.style.left = `${currentX}px`;
    rejectBtn.style.top = `${currentY}px`;
  }
});