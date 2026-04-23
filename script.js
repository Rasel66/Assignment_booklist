let books = JSON.parse(localStorage.getItem('myBooks_v2') || '[]');
 
function render() {
    const tbody = document.getElementById('bookTableBody');
    const countEl = document.getElementById('bookCount');
    const empty = document.getElementById('emptyState');
    const table = document.getElementById('bookTable');

    tbody.innerHTML = '';
    countEl.textContent = books.length + ' books';

    if (books.length === 0) {
    empty.style.display = 'block';
    table.style.display = 'none';
    return;
    }
    empty.style.display = 'none';
    table.style.display = 'table';

    books.forEach((book, i) => {
    const tr = document.createElement('tr');
    tr.dataset.id = book.id;

    const tdNum = document.createElement('td');
    tdNum.className = 'num';
    tdNum.textContent = i + 1;

    const tdTitle = document.createElement('td');
    tdTitle.className = 'title';
    tdTitle.textContent = book.title;

    const tdAuthor = document.createElement('td');
    tdAuthor.className = 'author';
    tdAuthor.textContent = book.author;

    const tdDel = document.createElement('td');
    tdDel.className = 'del';
    const btn = document.createElement('button');
    btn.className = 'btn-del';
    btn.textContent = 'Delete';
    btn.dataset.id = book.id;
    tdDel.appendChild(btn);

    tr.append(tdNum, tdTitle, tdAuthor, tdDel);
    tbody.appendChild(tr);
    });
}

function addBook() {
    const titleEl  = document.getElementById('bookTitle');
    const authorEl = document.getElementById('authorName');
    const title  = titleEl.value.trim();
    const author = authorEl.value.trim();

    if (!title || !author) {
    showToast('Please fill up the form');
    return;
    }

    books.push({ id: Date.now().toString(), title, author });
    localStorage.setItem('myBooks_v2', JSON.stringify(books));
    render();
    titleEl.value = '';
    authorEl.value = '';
    titleEl.focus();
    showToast('Books are added successfully!');
}


document.getElementById('bookTableBody').addEventListener('click', function(e) {
    const btn = e.target.closest('.btn-del');
    if (!btn) return;
    const row = btn.closest('tr');
    row.style.transition = 'opacity 0.2s';
    row.style.opacity = '0';
    setTimeout(() => {
    books = books.filter(b => b.id !== btn.dataset.id);
    localStorage.setItem('myBooks_v2', JSON.stringify(books));
    render();
    showToast('Books are deleted.');
    }, 220);
});

document.addEventListener('keydown', e => { if (e.key === 'Enter') addBook(); });

function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
}

render();