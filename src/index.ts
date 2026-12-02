type Book = {
    title: string;
    author: string;
    year: number;
    isAvailable: boolean;
}
const book: Book = {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    year: 2020,
    isAvailable: true,
}

const title: string = "Atomic Habits";
const author: string = "James Clear";
const year: number = 2018;
const isAvailable: boolean = true;

function getBookInfo(title: string, author: string, year: number): string {
    return `"${title}" by ${author}, published in ${year}.`
}

const getAvailabilityMessage = (isAvailable: boolean): string =>
    isAvailable ? "The book is available." : "The book is checked out.";

const getFullBookInfo = (book: Book): string => {
    return `${getBookInfo(book.title, book.author, book.year)}
${getAvailabilityMessage(book.isAvailable)}`;
}

console.log(getBookInfo(title, author, year));
console.log(getAvailabilityMessage(isAvailable));
console.log(getAvailabilityMessage(false));

console.log('----------------ADDITIONALLY--------------------')
console.log(getFullBookInfo(book));