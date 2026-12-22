import { ref, watch } from 'vue'

const VORONOI_STORAGE_KEY = 'hdlopesrocha.voronoiCards'

function readStoredFlag() {
  try {
    return window.localStorage.getItem(VORONOI_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

// Opt-in site effects. The project-card Voronoi fragment reveal stays off
// until the visitor enables it in the scene settings panel.
export const voronoiCardsEnabled = ref(
  typeof window !== 'undefined' ? readStoredFlag() : false
)

export function setVoronoiCardsEnabled(value) {
  voronoiCardsEnabled.value = !!value
}

export function toggleVoronoiCards() {
  voronoiCardsEnabled.value = !voronoiCardsEnabled.value
}

if (typeof window !== 'undefined') {
  watch(voronoiCardsEnabled, (value) => {
    try {
      window.localStorage.setItem(VORONOI_STORAGE_KEY, value ? '1' : '0')
    } catch {
      /* non-fatal: choice still applies for this session */
    }
  })
}
