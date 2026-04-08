const searchInput = document.getElementById('searchInput');
const itemList = document.getElementById('itemList');
const noResults = document.getElementById('noResults');

searchInput.addEventListener('keyup', function() {
    const filter = searchInput.value.toLowerCase();
    const items = itemList.getElementsByTagName('li');
    let found = false;

    for (let i = 0; i < items.length; i++) {
        let text = items[i].textContent || items[i].innerText;
        if (text.toLowerCase().includes(filter)) {
            items[i].style.display = '';
            found = true;
        } else {
            items[i].style.display = 'none';
        }
    }

    // Show or hide "No results found"
    noResults.style.display = found ? 'none' : 'block';
});