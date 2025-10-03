const color1 = document.getElementById("color1")
const color2 = document.getElementById("color2")
const type = document.getElementById("type")
const angle = document.getElementById("angle")
const preview = document.getElementById("preview")
const cssCode = document.getElementById("cssCode")
const angleBox = document.getElementById("angleBox")

function setGradient() {
  let gradient
  if (type.value === "linear") {
    gradient = `linear-gradient(${angle.value}deg, ${color1.value}, ${color2.value})`
    angleBox.style.display = "inline-block"
  } else {
    gradient = `radial-gradient(circle, ${color1.value}, ${color2.value})`
    angleBox.style.display = "none"
  }
  preview.style.background = gradient
  cssCode.value = `background: ${gradient};`
}

function copyCSS() {
  cssCode.select()
  document.execCommand("copy")
  alert("CSS code copied!")
}

function setRandom() {
  color1.value = randomColor()
  color2.value = randomColor()
  type.value = Math.random() > 0.5 ? "linear" : "radial"
  angle.value = Math.floor(Math.random() * 360)
  setGradient()
}

function randomColor() {
  return "#" + Math.floor(Math.random()*16777215).toString(16).padStart(6,'0')
}

function downloadImage() {
  const canvas = document.createElement("canvas")
  canvas.width = 1920
  canvas.height = 1080
  const ctx = canvas.getContext("2d")
  let grad
  if (type.value === "linear") {
    const angleRad = (angle.value * Math.PI) / 180
    const x = Math.cos(angleRad) * canvas.width
    const y = Math.sin(angleRad) * canvas.height
    grad = ctx.createLinearGradient(0, 0, x, y)
  } else {
    grad = ctx.createRadialGradient(canvas.width/2, canvas.height/2, 0, canvas.width/2, canvas.height/2, canvas.width/2)
  }
  grad.addColorStop(0, color1.value)
  grad.addColorStop(1, color2.value)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  const link = document.createElement("a")
  link.download = "background.png"
  link.href = canvas.toDataURL()
  link.click()
}

color1.addEventListener("input", setGradient)
color2.addEventListener("input", setGradient)
type.addEventListener("change", setGradient)
angle.addEventListener("input", setGradient)

setGradient()
