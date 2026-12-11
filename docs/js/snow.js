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

  function streak (rows) {
    return {
      right: sprite(rows),
      left: sprite(rows.map(row => Array.from(row).reverse().join('')))
    }
  }

  const layers = [
    {
      frames: [sprite(['b'])],
      shortStreak: streak(['b.', '.b']),
      longStreak: streak(['bb.', '..i']),
      areaPerFlake: 3600, speed: 9, sway: 2
    },
    {
      frames: [sprite(['.i.', 'iwb', '.b.'])],
      shortStreak: streak(['b..', '.i.', '..w']),
      longStreak: streak(['bb...', '..iiw']),
      areaPerFlake: 10000, speed: 18, sway: 5
    },
    {
      frames: [
        sprite(['..i..', '..w..', 'iwwwb', '..i..', '..b..']),
        sprite(['i...i', '.w.w.', '..w..', '.i.b.', 'b...b'])
      ],
      shortStreak: streak(['b....', '.ii..', '...iw']),
      longStreak: streak(['bb......', '..iii...', '.....iww']),
      areaPerFlake: 30000, speed: 28, sway: 8
    }
  ]

  const maxWindSpeed = 10
  const snowEnabled = document.getElementById('snow-enabled')
  const windSlider = document.getElementById('wind-speed')
  const directionControl = document.getElementById('wind-direction')
  const directionSigns = { random: 0, left: -1, right: 1 }
  const windLabels = Array.from(document.getElementById('wind-stops').children)
  const presetSpeeds = [null, 2.5, 5.5, maxWindSpeed]
  const storageKey = 'robos.snowSettings'

  let saved
  try {
    saved = JSON.parse(localStorage.getItem(storageKey))
  } catch {
    // Use the defaults when browser storage is unavailable.
  }

  // Older settings saved enabled=true even when only the wind controls changed.
  let snowOverride = saved?.enabled === false ? false : null
  if (typeof saved?.snowOverride === 'boolean') snowOverride = saved.snowOverride
  windSlider.value = Math.max(0, windLabels.findIndex(label => label.textContent === saved?.wind))
  if (typeof saved?.direction === 'string' && Object.hasOwn(directionSigns, saved.direction)) {
    directionControl.value = saved.direction
  }

  function saveSettings () {
    const wind = windLabels[windSlider.valueAsNumber].textContent
    try {
      localStorage.setItem(storageKey, JSON.stringify({ snowOverride, wind, direction: directionControl.value }))
    } catch {
      // The controls still apply for this session.
    }
  }

  function updateControls () {
    const index = windSlider.valueAsNumber
    windSlider.setAttribute('aria-valuetext', windLabels[index].textContent)
    windLabels.forEach((label, i) => label.classList.toggle('selected', i === index))
    windSlider.disabled = !snowEnabled.checked
    directionControl.disabled = !snowEnabled.checked
  }

  let presetSpeed = presetSpeeds[windSlider.valueAsNumber]
  let fixedDirection = directionSigns[directionControl.value]
  let snowfall = []
  let frame
  let midnightTimer
  let gust

  function nextGust (time, offset) {
    const direction = Math.random() < 0.5 ? -1 : 1
    const storm = Math.random() < 0.2
    const strength = storm ? 0.7 + 0.3 * Math.random() : Math.random() ** 2
    const duration = storm ? 20 + 12 * Math.random() : 1 + 6 * strength
    const naturalSpeed = direction * (1 + (maxWindSpeed - 1) * strength)
    const lead = 4 + Math.random() * 4
    return {
      createdAt: time,
      start: time + 1 + Math.random() * 4 + lead,
      duration,
      lead,
      clearing: 4 + Math.random() * 4,
      peakDensity: storm ? 0.7 + 0.3 * Math.random() : 0.06 + 0.4 * strength + 0.16 * Math.random(),
      naturalSpeed,
      offset
    }
  }

  function smoothStep (fraction) {
    const t = Math.max(0, Math.min(1, fraction))
    return t * t * (3 - 2 * t)
  }

  function windAt (time) {
    const direction = fixedDirection || Math.sign(gust.naturalSpeed)
    if (presetSpeed === maxWindSpeed) {
      // Hold the former peak gust speed through buildup, lulls, and clearing.
      const speed = direction * maxWindSpeed * 1.5
      return { speed, offset: gust.offset + speed * (time - gust.createdAt) }
    }
    const average = direction * (presetSpeed ?? Math.abs(gust.naturalSpeed))
    const progress = Math.max(0, Math.min(1, (time - gust.start) / gust.duration))
    return {
      speed: 6 * progress * (1 - progress) * average,
      offset: gust.offset + average * gust.duration * smoothStep(progress)
    }
  }

  function snowWeather (time) {
    if (time >= gust.start + gust.duration + gust.clearing) {
      gust = nextGust(time, windAt(time).offset)
    }
    const elapsed = time - gust.start
    // Snow arrives ahead of the wind, holds through its peak, then slowly clears.
    const buildup = smoothStep((elapsed + gust.lead) / (gust.lead + 0.2 * gust.duration))
    const clearing = smoothStep((elapsed - 0.6 * gust.duration) / (0.4 * gust.duration + gust.clearing))
    const wind = windAt(time)
    return {
      offset: wind.offset,
      speed: wind.speed,
      density: gust.peakDensity * buildup * (1 - clearing)
    }
  }

  function sizeSnow () {
    const scale = Math.max(2, Math.floor(Math.min(window.innerWidth, window.innerHeight) / 256))
    canvas.width = Math.ceil(window.innerWidth / scale)
    canvas.height = Math.ceil(window.innerHeight / scale)
    canvas.style.width = (canvas.width * scale) + 'px'
    canvas.style.height = (canvas.height * scale) + 'px'
    snowfall = layers.map(layer => {
      const calmCount = Math.ceil(canvas.width * canvas.height / layer.areaPerFlake)
      // Reuse the same flakes as the storm builds and clears.
      const flakes = Array.from({ length: calmCount * 5 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        phase: Math.random() * Math.PI * 2,
        speed: layer.speed * (0.8 + Math.random() * 0.4)
      }))
      return { layer, calmCount, flakes }
    })
  }

  function drawSnow (timestamp) {
    const time = timestamp / 1000
    const weather = snowWeather(time)
    const direction = weather.speed < 0 ? 'left' : 'right'
    context.clearRect(0, 0, canvas.width, canvas.height)
    for (const { layer, calmCount, flakes } of snowfall) {
      const count = calmCount + (flakes.length - calmCount) * weather.density
      const { frames, sway, shortStreak, longStreak } = layer
      const sidewaysSpeed = Math.abs(weather.speed) * sway
      // Wrap around a fixed margin so changing sprite shapes never moves a flake.
      const margin = longStreak.right.width
      const spanX = canvas.width + margin
      const spanY = canvas.height + margin
      for (let i = 0; i < count; i++) {
        const flake = flakes[i]
        let tile = frames[Math.floor(time * 2 + flake.phase) % frames.length]
        const slope = sidewaysSpeed / flake.speed
        if (slope >= 0.8) {
          tile = slope >= 2 ? longStreak[direction] : shortStreak[direction]
        }
        const drift = (weather.offset + Math.sin(time * 0.7 + flake.phase)) * sway
        const position = flake.x + drift
        const x = position - Math.floor((position + margin / 2) / spanX) * spanX
        const y = (flake.y + time * flake.speed) % spanY - margin / 2
        context.globalAlpha = Math.min(1, count - i)
        context.drawImage(tile, Math.round(x - tile.width / 2), Math.round(y - tile.height / 2))
      }
    }
    frame = requestAnimationFrame(drawSnow)
  }

  function syncSnow () {
    clearTimeout(midnightTimer)
    const now = new Date()
    snowEnabled.checked = snowOverride ?? (now.getMonth() === 11)
    updateControls()
    const active = snowEnabled.checked && !document.hidden && !reducedMotion.matches
    if (active && canvas.hidden) {
      sizeSnow()
      gust = nextGust(performance.now() / 1000, 0)
      canvas.hidden = false
      window.addEventListener('resize', sizeSnow)
      frame = requestAnimationFrame(drawSnow)
    } else if (!active && !canvas.hidden) {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', sizeSnow)
      canvas.hidden = true
      snowfall = []
    }

    if (!document.hidden && snowOverride === null) {
      const midnight = new Date(now)
      midnight.setHours(24, 0, 0, 0)
      midnightTimer = setTimeout(syncSnow, midnight - now)
    }
  }

  snowEnabled.addEventListener('change', () => {
    const seasonalDefault = new Date().getMonth() === 11
    snowOverride = snowEnabled.checked === seasonalDefault ? null : snowEnabled.checked
    syncSnow()
    saveSettings()
  })
  function changeWind () {
    const time = performance.now() / 1000
    const offset = canvas.hidden ? 0 : windAt(time).offset
    presetSpeed = presetSpeeds[windSlider.valueAsNumber]
    fixedDirection = directionSigns[directionControl.value]
    // Anchor the new motion at each flake's current position.
    if (!canvas.hidden) gust.offset += offset - windAt(time).offset
    updateControls()
    saveSettings()
  }

  windSlider.addEventListener('input', changeWind)
  directionControl.addEventListener('change', changeWind)

  reducedMotion.addEventListener('change', syncSnow)
  document.addEventListener('visibilitychange', syncSnow)
  syncSnow()
})()
