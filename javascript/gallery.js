
function filterImages(category) {
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        // Always show all if 'all' is clicked
        if (category === 'all') {
            card.style.display = 'block';
        } else {
            // Hide all cards first
            card.style.display = 'none';

            // Show only matching category
            if (card.classList.contains(category)) {
                card.style.display = 'block';
            }
        }
    });
}
