
const books = [
    { title: "הארי פוטר ואבן החכמים", author: "ג.ק. רולינג", year: 1997 },
    { title: "שר הטבעות", author: "ג.ר.ר. טולקין", year: 1954 },
    { title: "1984", author: "ג'ורג' אורוול", year: 1949 },
    { title: "האלכימאי", author: "פאולו קואלייו", year: 1988 },
    { title: "עלילות שרלוק הולמס", author: "ארתור קונן דויל", year: 1892 },
    { title: "גאווה ודעה קדומה", author: "ג'יין אוסטן", year: 1813 },
    { title: "מאה שנות בדידות", author: "גבריאל גרסיה מרקס", year: 1967 },
    { title: "הנסיך הקטן", author: "אנטואן דה סנט-אכזופרי", year: 1943 },
    { title: "דון קישוט", author: "מיגל דה סרוונטס", year: 1605 },
    { title: "הזקן והים", author: "ארנסט המינגווי", year: 1952 }
];

const searchInput = document.getElementById('searchInput');
const booksContainer = document.getElementById('booksContainer');



function createBookElement(book) {
    const bookDiv = document.createElement('div');
    bookDiv.className = 'book-item';
    
 
    const titleElement = document.createElement('div');
    titleElement.className = 'book-title';
    titleElement.textContent = book.title;
    
    const authorElement = document.createElement('div');
    authorElement.className = 'book-author';
    authorElement.textContent = book.author;
    
    const yearElement = document.createElement('div');
    yearElement.className = 'book-year';
    yearElement.textContent = book.year;
    
    bookDiv.appendChild(titleElement);
    bookDiv.appendChild(authorElement);
    bookDiv.appendChild(yearElement);
    
    return bookDiv;
}


function displayBooks(booksToShow) {

    booksContainer.innerHTML = '';
    
    if (booksToShow.length === 0) {

        const noResultsDiv = document.createElement('div');
        noResultsDiv.className = 'no-results';
        noResultsDiv.textContent = 'לא נמצאו ספרים מתאימים';
        booksContainer.appendChild(noResultsDiv);
    } else {
 
        booksToShow.forEach(book => {
            const bookElement = createBookElement(book);
            booksContainer.appendChild(bookElement);
        });
    }
}

function searchBooks(searchTerm) {
    if (searchTerm.trim() === '') {
    
        displayBooks(books);
    } else {
  
        const filteredBooks = books.filter(book => 
            book.title.toLowerCase().includes(searchTerm.toLowerCase())
        );
        displayBooks(filteredBooks);
    }
}


searchInput.addEventListener('input', function(event) {
    const searchTerm = event.target.value;
    searchBooks(searchTerm);
});


document.addEventListener('DOMContentLoaded', function() {
    displayBooks(books);
});