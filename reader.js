const $=selector=>document.querySelector(selector)
const icons={
 mark:'M6 3H18V21L12 17L6 21Z',
 settings:'M10 2H14L15 5L18 6L21 6L23 10L20 12L21 16L18 20L15 19L14 22H10L9 19L6 20L3 17L4 14L1 12L3 7L6 7L9 5Z M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
 list:'M3 6H4M8 6H21M3 12H4M8 12H21M3 18H4M8 18H21',
 search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21'
}
function icon(key,filled=false){
 return `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="${filled?'currentColor':'none'}"><path d="${icons[key]}"/></svg>`
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
