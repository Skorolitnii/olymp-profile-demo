const animationOptions = Array.from(document.querySelectorAll('[data-shop-animation]'))
const panel = document.querySelector('#version-preview')
const profileFrame = panel.querySelector('iframe')
const mobileLink = panel.querySelector('.preview__mobile')
const profileUrl = new URL(mobileLink.href)
const profileOrigin = new URL(profileFrame.src).origin
const requestedAnimation = new URLSearchParams(location.search).get('animation')
let activeAnimation = animationOptions.some((option) => option.dataset.shopAnimation === requestedAnimation)
  ? requestedAnimation
  : 'cart'

function syncPreview() {
  profileFrame.contentWindow?.postMessage({
    type: 'olymp:profile-selection',
    animation: activeAnimation,
  }, profileOrigin)
}

window.addEventListener('message', (event) => {
  if (event.origin === profileOrigin && event.source === profileFrame.contentWindow && event.data?.type === 'olymp:profile-ready') {
    syncPreview()
  }
})

function updatePreview() {
  const pageUrl = new URL(location.href)
  for (const setting of ['version', 'size', 'program', 'surface', 'level']) pageUrl.searchParams.delete(setting)
  for (const url of [pageUrl, profileUrl]) {
    if (activeAnimation === 'cart') url.searchParams.delete('animation')
    else url.searchParams.set('animation', activeAnimation)
  }
  mobileLink.href = profileUrl.href
  syncPreview()

  if (pageUrl.href !== location.href) {
    try {
      history.replaceState(null, '', pageUrl)
    } catch (error) {
      if (error.name !== 'SecurityError') throw error
    }
  }

  for (const option of animationOptions) {
    option.setAttribute('aria-pressed', String(option.dataset.shopAnimation === activeAnimation))
  }
}

for (const option of animationOptions) {
  option.addEventListener('click', () => {
    activeAnimation = option.dataset.shopAnimation
    updatePreview()
  })
}

updatePreview()
