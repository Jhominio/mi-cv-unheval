function changeTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
        tab.style.display = 'none';
    });
    const target = document.getElementById(tabId);
    target.classList.add('active');
    target.style.display = 'block';
}

function zoom(src) {
    const modal = document.getElementById('modal');
    modal.style.display = 'flex';
    document.getElementById('img-modal').src = src;
}