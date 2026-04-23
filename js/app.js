document.addEventListener('DOMContentLoaded', () => {
    // Navigation logic
    const navItems = document.querySelectorAll('.nav-links li');
    const viewSections = document.querySelectorAll('.view-section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            item.classList.add('active');

            // Hide all sections
            viewSections.forEach(section => {
                section.classList.remove('active');
            });

            // Show target section
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            
            // Re-render chart if navigating to dashboard to fix resizing issues
            if(targetId === 'dashboard' && window.performanceChartInstance) {
                window.performanceChartInstance.update();
            }
        });
    });

    // Mock search interaction
    const searchInput = document.querySelector('.search-bar input');
    searchInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            alert('Search functionality coming soon for: ' + searchInput.value);
            searchInput.value = '';
        }
    });

    // Mock download interactions
    const dlBtns = document.querySelectorAll('.dl-btn');
    dlBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const fileType = btn.textContent.trim();
            btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Downloading`;
            setTimeout(() => {
                btn.innerHTML = `<i class="fa-solid fa-check"></i> Complete`;
                setTimeout(() => {
                    btn.innerHTML = `<i class="fa-solid fa-download"></i> ${fileType}`;
                }, 2000);
            }, 1500);
        });
    });
});
