const images = document.querySelectorAll('img')
const cards = document.querySelectorAll('div')


console.log(images)
console.log(cards)

cards.forEach((card) => {  

    card.addEventListener('click', function() {
        if (card.children[0].classList.contains('pawn')) {
            card.children[0].classList = ''
            console.log(card.children[0])
        } 
        else if (card.children[0] && !card.children[0].classList.contains('pawn')) {
             card.children[0].classList = 'pawn'
        }
    })
})

