const matchesData = [
    {
        id: "m1",
        series: "IPL 2026 - Match 1",
        statusType: "live",
        statusText: "CSK need 42 runs in 24 balls",
        team1: { name: "Chennai Super Kings", short: "CSK", score: "145/4", overs: "16.0", color: "#f9cd05", logo: "CSK" },
        team2: { name: "Mumbai Indians", short: "MI", score: "186/8", overs: "20.0", color: "#004ba0", logo: "MI" },
        url: "https://www.cricbuzz.com/cricket-match/live-scores",
        details: { topBatsman: "MS Dhoni 45*(22)", topBowler: "J Bumrah 2/24 (4)", crr: "9.06", rrr: "10.50" }
    },
    {
        id: "m2",
        series: "IPL 2026 - Match 2",
        statusType: "live",
        statusText: "RCB elected to bat",
        team1: { name: "Royal Challengers B'lore", short: "RCB", score: "45/0", overs: "5.2", color: "#ea1a2a", logo: "RCB" },
        team2: { name: "Kolkata Knight Riders", short: "KKR", score: "", overs: "", color: "#3a225d", logo: "KKR" },
        url: "https://www.cricbuzz.com/cricket-match/live-scores",
        details: { topBatsman: "V Kohli 28*(18)", topBowler: "M Starc 0/12 (2)", crr: "8.43", rrr: "-" }
    },
    {
        id: "m3",
        series: "IPL 2026 - Match 3",
        statusType: "upcoming",
        statusText: "Tomorrow, 7:30 PM IST",
        team1: { name: "Delhi Capitals", short: "DC", score: "", overs: "", color: "#00008b", logo: "DC" },
        team2: { name: "Gujarat Titans", short: "GT", score: "", overs: "", color: "#1b2133", logo: "GT" },
        url: "https://www.cricbuzz.com/cricket-match/live-scores",
        details: { venue: "Arun Jaitley Stadium, Delhi", preview: "DC look for redemption against strong GT side." }
    },
    {
        id: "m4",
        series: "IPL 2026 - Match 4",
        statusType: "upcoming",
        statusText: "May 2, 3:30 PM IST",
        team1: { name: "Lucknow Super Giants", short: "LSG", score: "", overs: "", color: "#22d4fd", logo: "LSG" },
        team2: { name: "Rajasthan Royals", short: "RR", score: "", overs: "", color: "#ea1a77", logo: "RR" },
        url: "https://www.cricbuzz.com/cricket-match/live-scores",
        details: { venue: "Ekana Stadium, Lucknow", preview: "Crucial points on the line for both teams." }
    },
    {
        id: "m5",
        series: "IPL 2026 - Warmup",
        statusType: "finished",
        statusText: "SRH won by 8 wickets",
        team1: { name: "Sunrisers Hyderabad", short: "SRH", score: "165/2", overs: "18.4", color: "#ff822a", logo: "SRH" },
        team2: { name: "Punjab Kings", short: "PBKS", score: "164/7", overs: "20.0", color: "#ed1b24", logo: "PBK" },
        url: "https://www.cricbuzz.com/cricket-match/live-scores",
        details: { potm: "T Head 82*(40)", topBowler: "P Cummins 3/20 (4)", venue: "Rajiv Gandhi Stadium" }
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    initTicker();

    const matchGrid = document.getElementById('match-grid');
    if (matchGrid) {
        renderMatches(matchesData);
        initFilters();
    }
});

function initTicker() {
    const tickerContainer = document.getElementById('ticker-content');
    if (!tickerContainer) return;

    let tickerHTML = '';
    const liveMatches = matchesData.filter(m => m.statusType === 'live');
    
    if (liveMatches.length === 0) {
        tickerHTML = '<span class="ticker-item">No live matches at the moment. Check the schedule for upcoming fixtures.</span>';
    } else {
        liveMatches.forEach(m => {
            tickerHTML += `
                <span class="ticker-item">
                    <span class="live-dot"></span>
                    ${m.team1.short} ${m.team1.score} vs ${m.team2.short} ${m.team2.score || '(Yet to bat)'}
                </span>
            `;
        });
        tickerHTML += tickerHTML; 
    }
    
    tickerContainer.innerHTML = tickerHTML;
}

function renderMatches(data) {
    const grid = document.getElementById('match-grid');
    grid.innerHTML = '';

    data.forEach(match => {
        let statusClass = match.statusType === 'live' ? 'status-live' : match.statusType === 'upcoming' ? 'status-upcoming' : 'status-finished';
        let statusLabel = match.statusType === 'live' ? 'Live' : match.statusType === 'upcoming' ? 'Upcoming' : 'Result';
        const footerClass = (match.statusType === 'finished' || match.statusType === 'upcoming') ? 'neutral' : '';

        const cardHTML = `
            <div class="match-card" data-id="${match.id}" tabindex="0">
                <div class="match-header">
                    <span class="match-series">${match.series}</span>
                    <span class="status-badge ${statusClass}">${statusLabel}</span>
                </div>
                
                <div class="team-row">
                    <div class="team-info">
                        <div class="team-logo" style="color:${match.team1.color}">${match.team1.logo}</div>
                        <span class="team-name">${match.team1.short}</span>
                    </div>
                    <div class="team-score">
                        <div class="score-main">${match.team1.score || '-'}</div>
                        <div class="score-overs">${match.team1.overs ? `(${match.team1.overs})` : ''}</div>
                    </div>
                </div>
                
                <div class="team-row">
                    <div class="team-info">
                        <div class="team-logo" style="color:${match.team2.color}">${match.team2.logo}</div>
                        <span class="team-name">${match.team2.short}</span>
                    </div>
                    <div class="team-score">
                        <div class="score-main">${match.team2.score || '-'}</div>
                        <div class="score-overs">${match.team2.overs ? `(${match.team2.overs})` : ''}</div>
                    </div>
                </div>
                
                <div class="match-footer ${footerClass}">
                    ${match.statusText}
                </div>
            </div>
        `;
        grid.insertAdjacentHTML('beforeend', cardHTML);
    });

    document.querySelectorAll('.match-card').forEach(card => {
        card.addEventListener('click', () => {
            const matchId = card.getAttribute('data-id');
            const matchInfo = matchesData.find(m => m.id === matchId);
            if (matchInfo && matchInfo.url) {
                window.open(matchInfo.url, '_blank');
            }
        });
    });

    initPopupDetails();
}

function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            const filterValue = e.target.getAttribute('data-filter');
            if (filterValue === 'all') {
                renderMatches(matchesData);
            } else {
                const filtered = matchesData.filter(m => m.statusType === filterValue);
                renderMatches(filtered);
            }
        });
    });
}

function initPopupDetails() {
    const popup = document.getElementById('match-preview-popup');
    if (!popup) return;

    const cards = document.querySelectorAll('.match-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const matchId = card.getAttribute('data-id');
            const match = matchesData.find(m => m.id === matchId);
            if (!match) return;

            let contentHTML = '<div class="popup-details">';
            if (match.statusType === 'upcoming') {
                contentHTML += `
                    <div class="popup-row"><span class="p-label">Venue:</span> <span class="p-value">${match.details.venue}</span></div>
                    <div class="popup-row"><p class="p-value" style="font-weight:400; color:#fff; margin-top:5px;">${match.details.preview}</p></div>
                `;
            } else if (match.statusType === 'finished') {
                contentHTML += `
                    <div class="popup-row"><span class="p-label">PoTM:</span> <span class="p-value">${match.details.potm}</span></div>
                    <div class="popup-row"><span class="p-label">Top Bowler:</span> <span class="p-value">${match.details.topBowler}</span></div>
                    <div class="popup-row"><span class="p-label">Venue:</span> <span class="p-value">${match.details.venue}</span></div>
                `;
            } else {
                contentHTML += `
                    <div class="popup-row"><span class="p-label">Batter:</span> <span class="p-value" style="color:#fff;">${match.details.topBatsman}</span></div>
                    <div class="popup-row"><span class="p-label">Bowler:</span> <span class="p-value" style="color:#fff;">${match.details.topBowler}</span></div>
                    <div class="popup-row">
                        <span class="p-label">CRR:</span> <span class="p-value">${match.details.crr}</span>
                        <span class="p-label" style="margin-left:15px;">RRR:</span> <span class="p-value">${match.details.rrr}</span>
                    </div>
                `;
            }
            contentHTML += '</div>';
            
            popup.innerHTML = contentHTML;
            popup.classList.remove('hidden');
            popup.classList.add('popup-visible');
        });

        card.addEventListener('mousemove', (e) => {
            let x = e.clientX + 20;
            let y = e.clientY + 20;
            
            const popupRect = popup.getBoundingClientRect();
            if (x + popupRect.width > window.innerWidth) {
                x = e.clientX - popupRect.width - 20;
            }
            if (y + popupRect.height > window.innerHeight) {
                y = e.clientY - popupRect.height - 20;
            }

            popup.style.left = x + 'px';
            popup.style.top = y + 'px';
        });

        card.addEventListener('mouseleave', () => {
            popup.classList.remove('popup-visible');
        });
    });
}
