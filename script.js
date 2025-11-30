const backToTop = document.getElementById("backToTop");
window.onscroll = function(){
    if (document.body.scrollTop > 1 || document.documentElement.scrollTop > 1) {
        backToTop.style.display = "block";
    }else{
        backToTop.style.display = "none";
    }
};
backToTop.addEventListener("click",myFunction);
function myFunction(){
        window.scrollTo({
            top:0,
            behavior: "smooth"
        });
}

const toggleButton = document.getElementById("darkModeToggle");
const body = document.body;
const darkModeKey = 'darkModeEnabled';

// --- A. Load preference on page load ---
// Check localStorage for the user's preference
if (localStorage.getItem(darkModeKey) === 'true') {
    body.classList.add('dark-mode');
}

// --- B. Handle the toggle click ---
toggleButton.addEventListener('click', () => {
    // Toggle the 'dark-mode' class on the body
    body.classList.toggle('dark-mode');

    // Check if dark mode is now enabled
    const isDarkMode = body.classList.contains('dark-mode');

    // Save the preference to localStorage
    localStorage.setItem(darkModeKey, isDarkMode);
});

  //this here is for the filter in projects
    const filterButtons = document.querySelectorAll('.filters button');
        const projectCards = document.querySelectorAll('.project-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');

                const filterValue = button.getAttribute('data-filter');

                projectCards.forEach(card => {
                    const category = card.getAttribute('data-category');

                    if (filterValue === 'all' || category.includes(filterValue)) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                });
            });
        });