document.addEventListener('DOMContentLoaded', function() {
    const awardsCols = document.querySelectorAll('.awards-col');

    awardsCols.forEach(awardsCol => {
        const awardsList = awardsCol.querySelector('.awards-content ul');
        const awardsItems = awardsList.querySelectorAll('li');
        const viewMoreBtnBox = awardsCol.querySelector('.awards-btn-box');
        const viewMoreBtn = viewMoreBtnBox ? viewMoreBtnBox.querySelector('.custom-btn') : null;

        if (!awardsList || awardsItems.length <= 2 || !viewMoreBtn) {
            if (viewMoreBtnBox) {
                viewMoreBtnBox.style.display = 'none';
            }
            return;
        }

        // Set initial max-height for all items to their scrollHeight
        // This is crucial for the transition to work when showing items
        awardsItems.forEach(item => {
            item.style.maxHeight = item.scrollHeight + 'px';
        });

        // Initially hide items beyond the first two
        for (let i = 2; i < awardsItems.length; i++) {
            awardsItems[i].style.maxHeight = '0'; // Collapse them
            awardsItems[i].classList.add('awards-item-hidden'); // Add class for initial hidden state
        }

        viewMoreBtn.addEventListener('click', function(event) {
            event.preventDefault();

            if (viewMoreBtn.textContent === 'View More') {
                // Show all items
                for (let i = 2; i < awardsItems.length; i++) {
                    awardsItems[i].classList.remove('awards-item-hidden');
                    // Set max-height to scrollHeight to animate opening
                    awardsItems[i].style.maxHeight = awardsItems[i].scrollHeight + 'px';
                }
                viewMoreBtn.textContent = 'View Less';
            } else {
                // Hide items beyond the first two
                for (let i = 2; i < awardsItems.length; i++) {
                    // Set max-height to 0 to animate closing
                    awardsItems[i].style.maxHeight = '0';
                    // Add hidden class after transition completes (optional, but good for accessibility/layout)
                    // A small timeout ensures the transition starts before display:none might interfere
                    setTimeout(() => {
                        awardsItems[i].classList.add('awards-item-hidden');
                    }, 500); // Match this with your CSS transition duration
                }
                viewMoreBtn.textContent = 'View More';
            }
        });
    });
});