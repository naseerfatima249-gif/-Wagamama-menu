/**
 * BLOG AUTO-FETCH SYSTEM
 * 
 * Since vanilla JavaScript cannot read the local file system directly due to security restrictions,
 * this script simulates the auto-fetch functionality using a predefined array of post metadata.
 * 
 * If you were to deploy this, you would typically use a build script (like Node.js) to scan the 
 * /blog/ directory, extract the frontmatter/meta tags, and generate a JSON file (e.g., posts.json).
 * This script would then fetch that JSON file.
 * 
 * For this static HTML requirement, we simulate the 'fetched' data.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Simulated fetched data from the /blog/ folder based on YYYY-MM-DD-title.html naming
    const dynamicImages = [
        "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=600&auto=format&fit=crop", // Stunning sushi
        "https://images.unsplash.com/photo-1557872943-16a5ac26437e?q=80&w=600&auto=format&fit=crop", // Appetizing noodles
        "https://images.unsplash.com/photo-1581166397057-235af2b3c6dd?q=80&w=600&auto=format&fit=crop", // Full table spread
        "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=600&auto=format&fit=crop", // Katsu / meat
        "https://images.unsplash.com/photo-1626804475297-41609ea264eb?q=80&w=600&auto=format&fit=crop"  // Elegant meal
    ];

    const allPosts = [
        {
            title: "Wagamama Menu: The Ultimate Guide to Japanese-Inspired Dining",
            url: "index.html",
            excerpt: "Discover everything you need to know about Japanese-inspired dining in the UK. Explore flavours, popular dishes, and tips for enjoying a fantastic meal out.",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=600&auto=format&fit=crop",
            author: "Muzammil Hussain",
            date: "2024-01-15",
            category: "Guides"
        },
        {
            title: "The 5 Best Ramen Choices for Beginners",
            url: "blog/2024-01-10-top-ramen-choices.html",
            excerpt: "If you are new to the world of noodle soups, navigating the options can be overwhelming. Here are the top five choices to get you started.",
            image: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=600&auto=format&fit=crop",
            author: "Muzammil Hussain",
            date: "2024-01-10",
            category: "Guides"
        },
        {
            title: "A Comprehensive Guide to Vegan Teppanyaki",
            url: "blog/2024-01-05-vegan-guide.html",
            excerpt: "Plant-based eating doesn't mean compromising on flavour. Explore the rich, sizzling world of vegan teppanyaki dishes.",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop",
            author: "Muzammil Hussain",
            date: "2024-01-05",
            category: "Vegan"
        },
        // Generating enough posts to demonstrate pagination (9 per page requirement)
        ...Array.from({ length: 12 }, (_, i) => ({
            title: `Exploring Japanese Flavours Part ${i + 1}`,
            url: `blog/2023-12-${30 - i}-flavours-part-${i + 1}.html`,
            excerpt: `Join us as we dive deeper into the unique ingredients and cooking methods that define modern Japanese-inspired cuisine in the UK.`,
            image: (i === 9) ? "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=600&auto=format&fit=crop" 
                 : (i === 4) ? "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?q=80&w=600&auto=format&fit=crop"
                 : dynamicImages[i % dynamicImages.length],
            author: "Muzammil Hussain",
            date: `2023-12-${30 - i}`,
            category: i % 2 === 0 ? "Reviews" : "News"
        }))
    ];

    const postsPerPage = 9;
    let currentPage = 1;
    let filteredPosts = [...allPosts];

    const gridContainer = document.getElementById('blog-grid-container');
    const paginationContainer = document.getElementById('pagination-container');
    
    // Sort by newest first (simulating the YYYY-MM-DD filename convention)
    filteredPosts.sort((a, b) => new Date(b.date) - new Date(a.date));

    function renderPosts(page) {
        gridContainer.innerHTML = ''; // Clear loading/existing
        
        const startIndex = (page - 1) * postsPerPage;
        const endIndex = startIndex + postsPerPage;
        const postsToShow = filteredPosts.slice(startIndex, endIndex);

        if (postsToShow.length === 0) {
            gridContainer.innerHTML = '<p>No articles found.</p>';
            return;
        }

        postsToShow.forEach(post => {
            // Format date for display
            const dateObj = new Date(post.date);
            const formattedDate = dateObj.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

            const articleHTML = `
                <article class="post-card">
                    <a href="${post.url}">
                        <img src="${post.image}" alt="${post.title}" class="post-thumbnail">
                    </a>
                    <div class="post-card-content">
                        <span style="font-size: 0.75rem; font-weight: bold; color: var(--primary-color); text-transform: uppercase; margin-bottom: 0.5rem; display: block;">${post.category}</span>
                        <h3 class="post-card-title"><a href="${post.url}">${post.title}</a></h3>
                        <p class="post-card-excerpt">${post.excerpt}</p>
                        <div class="post-meta">
                            <span>By ${post.author}</span>
                            <span>${formattedDate}</span>
                        </div>
                    </div>
                </article>
            `;
            gridContainer.insertAdjacentHTML('beforeend', articleHTML);
        });
    }

    function renderPagination() {
        paginationContainer.innerHTML = '';
        const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

        if (totalPages <= 1) return;

        // Previous button
        const prevBtn = document.createElement('button');
        prevBtn.innerText = 'Previous';
        prevBtn.disabled = currentPage === 1;
        if (currentPage === 1) prevBtn.style.opacity = '0.5';
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                updateView();
            }
        });
        paginationContainer.appendChild(prevBtn);

        // Page numbers
        for (let i = 1; i <= totalPages; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.innerText = i;
            if (i === currentPage) pageBtn.classList.add('active');
            pageBtn.addEventListener('click', () => {
                currentPage = i;
                updateView();
            });
            paginationContainer.appendChild(pageBtn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.innerText = 'Next';
        nextBtn.disabled = currentPage === totalPages;
        if (currentPage === totalPages) nextBtn.style.opacity = '0.5';
        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage++;
                updateView();
            }
        });
        paginationContainer.appendChild(nextBtn);
    }

    function updateView() {
        renderPosts(currentPage);
        renderPagination();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Initialize
    updateView();

    // Setup filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            const category = e.target.innerText;
            if (category === 'All') {
                filteredPosts = [...allPosts];
            } else {
                filteredPosts = allPosts.filter(p => p.category === category);
            }
            
            currentPage = 1;
            updateView();
        });
    });
});
