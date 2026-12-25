//get last page update datetime
document.getElementById("last-updated").textContent = document.lastModified;
document.getElementById('consent-btn').addEventListener('click', function() {
    document.getElementById('consent-screen').style.display = 'none';
    document.getElementById('main-content').style.display = 'block';
});

