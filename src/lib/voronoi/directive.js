import { registerCard, unregisterCard } from './engine.js'

// Usage: v-voronoi on any card element (or on a component whose root is a card).
// The element itself stays the authoritative card; the directive only schedules
// the temporary fragment overlay when the card approaches the viewport.
export const vVoronoi = {
  mounted(el) {
    registerCard(el)
  },
  beforeUnmount(el) {
    unregisterCard(el)
  }
}
