const title: string = "Atomic Habits";
const author: string = "James Clear";
const year: number = 2018;
const isAvailable: boolean = true;

function getBookInfo(title: string, author: string, year: number): string {
    return`"${title}" by ${author}, published in ${year}.`
}

const getAvailabilityMessage = (isAvailable: boolean) =>
    isAvailable ? "The book is available." : "The book is checked out.";

console.log(getBookInfo(title, author, year));
console.log(getAvailabilityMessage(isAvailable));
console.log(getAvailabilityMessage(false));
