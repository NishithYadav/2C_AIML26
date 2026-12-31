export class Book {
    constructor(isbn, title, author) {
        this.isbn = isbn;
        this.title = title;
        this.author = author;
        this.available = true;
    }
}

export class Member {
    constructor(id, name) {
        this.id = id;
        this.name = name;
        this.borrowed = [];
    }
}

export class Library {
    constructor() {
        this.books = new Map();
        this.members = new Map();
    }

    addBook(book) { this.books.set(book.isbn, book); }
    registerMember(member) { this.members.set(member.id, member); }

    borrowBook(memberId, isbn) {
        const member = this.members.get(memberId);
        const book = this.books.get(isbn);
        if (!member || !book) throw new Error("Member or book not found");
        if (!book.available) throw new Error("Book is currently borrowed");
        book.available = false;
        member.borrowed.push(isbn);
        return true;
    }

    returnBook(memberId, isbn) {
        const member = this.members.get(memberId);
        const book = this.books.get(isbn);
        if (!member || !book) throw new Error("Member or book not found");
        const idx = member.borrowed.indexOf(isbn);
        if (idx === -1) throw new Error("Member did not borrow this book");
        member.borrowed.splice(idx, 1);
        book.available = true;
        return true;
    }
}
