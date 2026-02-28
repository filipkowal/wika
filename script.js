document.addEventListener('DOMContentLoaded', () => {
    // 1. Copy to Clipboard Functionality
    const copyBtn = document.getElementById('copy-btn');
    const emailToCopy = 'wiktoria.kras@proton.me';
    const toast = document.getElementById('toast');
    let toastTimeout;

    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            try {
                // Execute copy
                await navigator.clipboard.writeText(emailToCopy);
                
                // UX Feedback Update
                copyBtn.textContent = '[copied]';
                
                showToast('Email copied to clipboard!');

                // Revert icon back
                setTimeout(() => {
                    copyBtn.textContent = '[copy]';
                }, 2000);

            } catch (err) {
                console.error('Failed to copy text: ', err);
                copyBtn.textContent = '[error]';
                showToast('Failed to copy');
                
                setTimeout(() => {
                    copyBtn.textContent = '[copy]';
                }, 2000);
            }
        });
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        
        if (toastTimeout) {
            clearTimeout(toastTimeout);
        }
        
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // 2. Scroll Reveal Animation for Gallery Items
    const observerOptions = {
        root: null, // Use viewport
        rootMargin: '0px 0px -100px 0px', // Trigger slightly before it comes fully into view
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const gridItems = document.querySelectorAll('.grid-item');
    gridItems.forEach((item, index) => {
        // Optional: Stagger the delay slightly based on position if they load simultaneously
        item.style.transitionDelay = `${(index % 2) * 0.1}s`;
        item.classList.remove('visible'); // make sure they animate back in
        observer.observe(item);
    });
});
