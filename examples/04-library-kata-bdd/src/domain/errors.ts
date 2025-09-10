export class NotFoundError extends Error {
    constructor(message = "Not found") { super(message); this.name = "NotFoundError"; }
}

export class CopiesUnavailableError extends Error {
    constructor(message = "No copies available") { super(message); this.name = "CopiesUnavailableError"; }
}

export class AlreadyLoanedError extends Error {
    constructor(message = "Reader already has this book loaned") { super(message); this.name = "AlreadyLoanedError"; }
}