(function () {
  const canvas = document.getElementById('december-snow')
  const context = canvas.getContext('2d')
  if (!context) return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const palette = { b: '#789', i: '#bde', w: '#fff' }

  // Each character is one pixel. Dots leave the screen underneath visible.
  function sprite (rows) {
    const tile = document.createElement('canvas')
    tile.width = rows[0].length
    tile.height = rows.length
    const brush = tile.getContext('2d')
    rows.forEach((row, y) => {
      Array.from(row).forEach((pixel, x) => {
        if (pixel === '.') return
        brush.fillStyle = palette[pixel]
        brush.fillRect(x, y, 1, 1)
      })
    })
    return tile
  }

  const layers = [
    { frames: [sprite(['b'])], areaPerFlake: 2300, speed: 9, sway: 2 },
    { frames: [sprite(['.i.', 'iwb', '.b.'])], areaPerFlake: 6500, speed: 18, sway: 5 },
    {
      frames: [
        sprite(['..i..', '..w..', 'iwwwb', '..i..', '..b..']),
        sprite(['i...i', '.w.w.', '..w..', '.i.b.', 'b...b'])
      ],
      areaPerFlake: 19000, speed: 28, sway: 8
    }
  ]

  let flakes = []
  let frame
  let midnightTimer

  function sizeSnow () {
    const scale = Math.max(2, Math.floor(Math.min(window.innerWidth, window.innerHeight) / 256))
    canvas.width = Math.ceil(window.innerWidth / scale)
    canvas.height = Math.ceil(window.innerHeight / scale)
    canvas.style.width = (canvas.width * scale) + 'px'
    canvas.style.height = (canvas.height * scale) + 'px'
    flakes = []
    for (const layer of layers) {
      const count = Math.ceil(canvas.width * canvas.height / layer.areaPerFlake)
      for (let i = 0; i < count; i++) {
        flakes.push({
          layer,
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          phase: Math.random() * Math.PI * 2,
          speed: layer.speed * (0.8 + Math.random() * 0.4)
        })
      }
    }
  }

  function drawSnow (timestamp) {
    const time = timestamp / 1000
    context.clearRect(0, 0, canvas.width, canvas.height)
    for (const flake of flakes) {
      const { frames, sway } = flake.layer
      const tile = frames[Math.floor(time * 2 + flake.phase) % frames.length]
      const x = flake.x + Math.sin(time * 0.7 + flake.phase) * sway
      const y = (flake.y + time * flake.speed) % (canvas.height + tile.height) - tile.height
      context.drawImage(tile, Math.round(x), Math.round(y))
    }
    frame = requestAnimationFrame(drawSnow)
  }

  function syncSnow () {
    clearTimeout(midnightTimer)
    const now = new Date()
    const canAnimate = !document.hidden && !reducedMotion.matches
    const active = canAnimate && now.getMonth() === 11
    if (active && canvas.hidden) {
      sizeSnow()
      canvas.hidden = false
      window.addEventListener('resize', sizeSnow)
      frame = requestAnimationFrame(drawSnow)
    } else if (!active && !canvas.hidden) {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', sizeSnow)
      canvas.hidden = true
      flakes = []
    }

    if (canAnimate) {
      const midnight = new Date(now)
      midnight.setHours(24, 0, 0, 0)
      midnightTimer = setTimeout(syncSnow, midnight - now)
    }
  }

  reducedMotion.addEventListener('change', syncSnow)
  document.addEventListener('visibilitychange', syncSnow)
  syncSnow()
})()
