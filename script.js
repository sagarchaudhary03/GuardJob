// Get the button and body element
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    // Toggle the dark-theme class
    body.classList.toggle('dark-theme');
    


// --- Settings: Keyword management and reset behavior ---
// Persisted in localStorage under 'guardJobKeywords'
(function() {
    const KEYWORDS_KEY = 'guardJobKeywords';
    const keywordListEl = document.getElementById('keyword-list');
    const newKeywordInput = document.getElementById('new-keyword');
    const addKeywordBtn = document.getElementById('add-keyword-btn');
    const resetBtn = document.getElementById('reset-data-btn');
    const historyBody = document.getElementById('history-body');

    function getKeywords() {
        try {
            return JSON.parse(localStorage.getItem(KEYWORDS_KEY)) || [];
        } catch (e) {
            return [];
        }
    }

    function saveKeywords(list) {
        localStorage.setItem(KEYWORDS_KEY, JSON.stringify(list));
    }

    function renderKeywords() {
        if (!keywordListEl) return;
        const list = getKeywords();
        keywordListEl.innerHTML = '';

        if (list.length === 0) {
            const p = document.createElement('p');
            p.className = 'muted';
            p.innerText = 'No custom keywords added.';
            keywordListEl.appendChild(p);
            return;
        }

        list.forEach(kw => {
            const tag = document.createElement('div');
            tag.className = 'keyword-tag';
            tag.innerText = kw;

            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-keyword-btn';
            removeBtn.setAttribute('aria-label', `Remove ${kw}`);
            removeBtn.innerText = '×';
            removeBtn.addEventListener('click', () => {
                removeKeyword(kw);
            });

            tag.appendChild(removeBtn);
            keywordListEl.appendChild(tag);
        });
    }

    function addKeyword(raw) {
        if (!raw) return;
        const kw = raw.trim();
        if (!kw) return;
        const list = getKeywords();
        if (list.map(x => x.toLowerCase()).includes(kw.toLowerCase())) {
            alert('Keyword already exists.');
            return;
        }
        list.push(kw);
        saveKeywords(list);
        renderKeywords();
        if (newKeywordInput) newKeywordInput.value = '';
    }

    function removeKeyword(kw) {
        const list = getKeywords().filter(k => k.toLowerCase() !== kw.toLowerCase());
        saveKeywords(list);
        renderKeywords();
    }

    function resetAllData() {
        if (!confirm('Are you sure you want to reset all local data? This cannot be undone.')) return;

        // Remove specific keys we manage
        localStorage.removeItem('guardJobHistory');
        localStorage.removeItem('guardJobStats');
        localStorage.removeItem(KEYWORDS_KEY);

        // Quick UI resets
        // Reset overview numbers (first three .stat-card .number elements)
        const statNumbers = document.querySelectorAll('.stat-card .number');
        if (statNumbers && statNumbers.length >= 3) {
            statNumbers[0].innerText = '0';
            statNumbers[1].innerText = '0';
            statNumbers[2].innerText = '0';
        }

        if (historyBody) historyBody.innerHTML = '';

        renderKeywords();
        alert('Local data reset.');
    }

    // Attach events
    if (addKeywordBtn && newKeywordInput) {
        addKeywordBtn.addEventListener('click', () => addKeyword(newKeywordInput.value));

        // allow Enter to add
        newKeywordInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addKeyword(newKeywordInput.value);
            }
        });
    }

    if (resetBtn) resetBtn.addEventListener('click', resetAllData);

    // Initial render
    renderKeywords();
})();
    // Update button icon/text based on theme
    const isDark = body.classList.contains('dark-theme');
    themeToggle.innerHTML = isDark 
        ? '<i class="fas fa-sun"></i> Light Mode' 
        : '<i class="fas fa-moon"></i> Dark Mode';
});

// Example: Simple alert for buttons
document.querySelectorAll('.btn-primary').forEach(button => {
    button.addEventListener('click', () => {
        alert("Analyzing job data... Please wait.");
    });
});




/**
 * GuardJob Logic
 * This script handles the interaction between the UI and the detection logic.
 */

// 1. Select the elements
const scanButton = document.getElementById('scan-btn');
const jobInput = document.getElementById('job-description-input');
const resultDisplay = document.getElementById('result-status');

// 2. Add Event Listener for the Scan Button
if (scanButton) {
    scanButton.addEventListener('click', function() {
        const text = jobInput.value;

        if (text.trim() === "") {
            alert("Please paste a job description first!");
            return;
        }

        // Simulate a detection process
        performDetection(text);
    });
}

/**
 * Simple simulation of a detection algorithm
 * @param {string} input - The job text to analyze
 */
function performDetection(input) {
    // Show a loading state
    if (resultDisplay) resultDisplay.innerText = "Analyzing...";

    const DEFAULT_KEYWORDS = ["wire transfer", "unlimited money", "no experience required", "whatsapp", "urgent"];
    const stored = (() => {
        try { return JSON.parse(localStorage.getItem('guardJobKeywords')) || []; } catch (e) { return []; }
    })();
    const redFlags = (stored && stored.length) ? stored : DEFAULT_KEYWORDS;

    let score = 0;
    const lowerInput = String(input || '').toLowerCase();

    redFlags.forEach(flag => {
        if (!flag) return;
        if (lowerInput.includes(String(flag).toLowerCase())) {
            score += 25;
        }
    });

    // Update the UI based on results
    setTimeout(() => {
        if (!resultDisplay) return;
        if (score > 40) {
            resultDisplay.innerText = "High Risk: Potential Scam Detected!";
            resultDisplay.style.color = "red";
        } else {
            resultDisplay.innerText = "Safe: This job looks legitimate.";
            resultDisplay.style.color = "green";
        }
    }, 1500); // 1.5 second delay to feel "real"
}


// Sidebar navigation: show/hide sections by setting style.display
document.querySelectorAll('#site-sidebar .nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.dataset.target;
        if (!targetId) return;

        // Hide all main sections
        document.querySelectorAll('#main-content > section').forEach(sec => {
            // remove any inline display style
            sec.style.display = 'none';
            sec.classList.remove('active');
        });

        // Show the requested section and restore appropriate display
        const target = document.getElementById(targetId);
        if (target) {
            // Choose display type based on section classes to preserve layout
            if (target.classList.contains('stats-grid')) {
                target.style.display = 'grid';
                target.style.gridTemplateColumns = 'repeat(3, 1fr)';
                target.style.gap = '1.5rem';
            } else if (target.classList.contains('features-grid')) {
                target.style.display = 'grid';
                target.style.gridTemplateColumns = 'repeat(auto-fit, minmax(150px, 1fr))';
                target.style.gap = '1rem';
            } else {
                target.style.display = 'block';
            }
            target.classList.add('active');
        }

        // Update active state on sidebar items
        document.querySelectorAll('#site-sidebar .nav-links li').forEach(li => li.classList.remove('active'));
        const parentLi = link.closest('li');
        if (parentLi) parentLi.classList.add('active');
    });
});


// --- Mobile menu toggle for sidebar ---
const mobileMenuIcon = document.getElementById('mobile-menu-icon');
const siteSidebar = document.getElementById('site-sidebar');

if (mobileMenuIcon && siteSidebar) {
    mobileMenuIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        siteSidebar.classList.toggle('open');
    });

    // Close sidebar when clicking outside on small screens
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!siteSidebar.contains(e.target) && !mobileMenuIcon.contains(e.target)) {
                siteSidebar.classList.remove('open');
            }
        }
    });

    // Ensure sidebar closes when resizing to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) siteSidebar.classList.remove('open');
    });
}



// Initialize by showing the first section// Grab elements from the DOM
const scanBtn = document.getElementById('scan-btn');
const clearBtn = document.getElementById('clear-btn');
const jobinput = document.getElementById('job-input');
const resultContainer = document.getElementById('result-container');
const riskLevel = document.getElementById('risk-level');
const riskBadge = document.getElementById('risk-badge');
const resultText = document.getElementById('result-text');

// Function to handle scanning
scanBtn.addEventListener('click', () => {
    const text = jobinput.value.trim();
    
    if (!text) {
        alert("Please paste some text to analyze!");
        return;
    }

    // Show result card and simulate loading
    resultContainer.classList.remove('hidden');
    resultText.innerText = "Scanning for phishing patterns...";
    
    // Simple analysis logic
    setTimeout(() => {
        analyzeText(text);
    }, 1000);
});

function analyzeText(content) {
    const DEFAULT_KEYWORDS = ["wire transfer", "unlimited money", "no experience required", "whatsapp", "urgent"];
    const stored = (() => {
        try { return JSON.parse(localStorage.getItem('guardJobKeywords')) || []; } catch (e) { return []; }
    })();
    const redFlags = (stored && stored.length) ? stored : DEFAULT_KEYWORDS;

    const lowerContent = String(content || '').toLowerCase();
    let score = 0;

    // Each matched keyword increases score; cap at 100
    redFlags.forEach(flag => {
        if (!flag) return;
        if (lowerContent.includes(String(flag).toLowerCase())) score += 25;
    });

    if (score > 100) score = 100;

    // Update UI based on score
    if (riskLevel) riskLevel.style.width = score + "%";

    if (score > 50) {
        if (resultText) resultText.innerText = "Warning: Multiple red flags detected! Proceed with extreme caution.";
        if (riskLevel) riskLevel.style.backgroundColor = "#e74c3c"; // Red
        if (riskBadge) {
            riskBadge.innerText = "High Risk";
            riskBadge.style.backgroundColor = "#fadbd8";
            riskBadge.style.color = "#e74c3c";
        }
    } else {
        if (resultText) resultText.innerText = "This posting appears to be safe based on common patterns.";
        if (riskLevel) riskLevel.style.backgroundColor = "#2ecc71"; // Green
        if (riskBadge) {
            riskBadge.innerText = "Safe";
            riskBadge.style.backgroundColor = "#d5f5e3";
            riskBadge.style.color = "#2ecc71";
        }
    }
}

// Clear button logic
clearBtn.addEventListener('click', () => {
    jobInput.value = "";
    resultContainer.classList.add('hidden');
});


// 1. Select all sidebar links and content sections
const navLinks = document.querySelectorAll('.nav-links li');
const sections = document.querySelectorAll('.content-section');

// 2. Add click event to each link
navLinks.forEach(link => {
    link.addEventListener('click', function() {
        // Remove 'active' class from all links
        navLinks.forEach(item => item.classList.remove('active'));
        // Add 'active' class to the clicked link
        this.classList.add('active');

        // Get the name of the section to show (based on text content)
        const targetSection = this.innerText.trim().toLowerCase();
        showSection(targetSection);
    });
});

/**
 * Logic to hide all sections and show only the selected one
 * @param {string} sectionId - The ID name (dashboard, scanner, history)
 */
function showSection(sectionId) {
    sections.forEach(section => {
        section.classList.add('hidden'); // Hide all
        
        // If the section ID includes the name we clicked, show it
        if (section.id.includes(sectionId)) {
            section.classList.remove('hidden');
        }
    });
}


// --- 8. PDF REPORT GENERATION ---
const reportBtn = document.getElementById('download-report-btn');

if (reportBtn) {
    reportBtn.addEventListener('click', () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // 1. Get Data from LocalStorage
        const currentStats = JSON.parse(localStorage.getItem('guardJobStats')) || stats;
        const history = JSON.parse(localStorage.getItem('guardJobHistory')) || [];

        // 2. Set PDF Header
        doc.setFontSize(22);
        doc.setTextColor(44, 62, 80); // Your sidebar color
        doc.text("GuardJob - Security Analysis Report", 20, 20);
        
        doc.setFontSize(12);
        doc.setTextColor(100);
        doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 30);
        doc.line(20, 35, 190, 35); // Horizontal line

        // 3. Add Dashboard Statistics
        doc.setFontSize(16);
        doc.setTextColor(0);
        doc.text("Activity Summary", 20, 50);
        
        doc.setFontSize(12);
        doc.text(`Total Jobs Scanned: ${currentStats.scanned}`, 25, 60);
        doc.text(`Flagged as High Risk: ${currentStats.flagged}`, 25, 70);
        doc.text(`Verified Legitimate: ${currentStats.verified}`, 25, 80);

        // 4. List Recent Flagged Scans
        doc.setFontSize(16);
        doc.text("Recent Flagged Jobs", 20, 100);
        
        let yPosition = 110;
        const flaggedItems = history.filter(item => item.status === 'Flagged').slice(0, 5);

        if (flaggedItems.length === 0) {
            doc.setFontSize(11);
            doc.text("No high-risk jobs detected in recent history.", 25, yPosition);
        } else {
            flaggedItems.forEach((item, index) => {
                doc.setFontSize(11);
                doc.text(`${index + 1}. [${item.date}] Score: ${item.score}%`, 25, yPosition);
                doc.setFontSize(10);
                doc.setTextColor(150);
                doc.text(`Snippet: ${item.snippet}...`, 30, yPosition + 5);
                
                doc.setTextColor(0);
                yPosition += 15;
            });
        }

        // 5. Footer
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text("This is an automated report generated by GuardJob Fake Job Detection System.", 20, 280);

        // 6. Save the PDF
        doc.save("GuardJob_Security_Report.pdf");
    });
}



const menuIcon = document.getElementById('mobile-menu-icon');
const navList = document.querySelector('.nav-links');

if (menuIcon) {
    menuIcon.addEventListener('click', () => {
        navList.classList.toggle('active-menu');
    });
}