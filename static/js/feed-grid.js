if (typeof ResizeObserver === 'function') {
  const observer = new ResizeObserver(entries => {
    const spans = entries.map(({ target: card }) => {
      const item = card.parentElement
      const { gridAutoRows, columnGap } = getComputedStyle(item.parentElement)
      const height = card.getBoundingClientRect().height
      const rows = Math.ceil((height + parseFloat(columnGap)) / parseFloat(gridAutoRows))

      return { item, rows }
    })

    for (const { item, rows } of spans) {
      item.style.gridRowEnd = `span ${rows}`
    }
  })

  for (const grid of document.querySelectorAll('.cards:not(.cards-tiles, .cards-previews)')) {
    grid.classList.add('cards-packed')

    for (const card of grid.querySelectorAll(':scope > li > .card')) {
      observer.observe(card, { box: 'border-box' })
    }
  }
}
