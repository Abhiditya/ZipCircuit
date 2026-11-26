// URL History Page JavaScript

let allUrls = [];

/**
 * Fetch all URLs from the API and render the list
 */
async function loadHistory() {
    const listDiv = document.getElementById('historyList');

    try {
        const response = await fetch('/api/urls');
        if (!response.ok) {
            throw new Error('Failed to load URLs');
        }
        allUrls = await response.json();
        renderList(applyFilter());
    } catch (error) {
        listDiv.innerHTML = '<p class="history-empty">Failed to load history. Please try again.</p>';
    }
}

/**
 * Apply the text filter to the URL list
 */
function applyFilter() {
    const query = document.getElementById('filterInput').value.trim().toLowerCase();
    if (!query) {
        return allUrls;
    }
    return allUrls.filter(url =>
        url.originalUrl.toLowerCase().includes(query) ||
        url.shortCode.toLowerCase().includes(query) ||
        url.shortUrl.toLowerCase().includes(query)
    );
}

/**
 * Render filtered URLs into the list
 */
function renderList(urls) {
    const listDiv = document.getElementById('historyList');
    const countSpan = document.getElementById('historyCount');

    // Newest first
    const sorted = [...urls].sort((a, b) => b.createdAt - a.createdAt);

    countSpan.textContent = `${sorted.length} link${sorted.length === 1 ? '' : 's'}`;

    if (sorted.length === 0) {
        listDiv.innerHTML = '<p class="history-empty">No URLs found.</p>';
        return;
    }

    listDiv.innerHTML = '';
    sorted.forEach(url => {
        listDiv.appendChild(createHistoryRow(url));
    });
}

/**
 * Create a row element for a single URL
 */
function createHistoryRow(url) {
    const row = document.createElement('div');
    row.className = 'history-row';

    const created = new Date(url.createdAt).toLocaleDateString(undefined, {
        year: 'numeric', month: 'short', day: 'numeric'
    });

    row.innerHTML = `
        <div class="history-main">
            <a class="history-original" href="${escapeHtml(url.originalUrl)}" target="_blank" rel="noopener">${escapeHtml(url.originalUrl)}</a>
            <div class="history-meta">
                <a class="history-short" href="${escapeHtml(url.shortUrl)}" target="_blank" rel="noopener">${escapeHtml(url.shortUrl)}</a>
                <span class="history-date">${created}</span>
            </div>
        </div>
        <div class="history-stats">
            <span class="history-clicks" title="Clicks">${url.clickCount}</span>
            <span class="history-clicks-label">clicks</span>
        </div>
    `;
    return row;
}

/**
 * Escape HTML to prevent injection from stored URLs
 */
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/**
 * Initialize page
 */
function init() {
    document.getElementById('filterInput').addEventListener('input', () => {
        renderList(applyFilter());
    });
    loadHistory();
}

document.addEventListener('DOMContentLoaded', init);
