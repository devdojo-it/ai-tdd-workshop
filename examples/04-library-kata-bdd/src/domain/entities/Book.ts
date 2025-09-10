export type BookId = string;

export class Book {
    constructor(
        public id: BookId,
        public title: string,
        public author: string,
        public totalCopies: number,
        public availableCopies: number
    ) {
        if (totalCopies < 0 || availableCopies < 0) throw new Error("Copies cannot be negative");
        if (availableCopies > totalCopies) throw new Error("Available copies cannot exceed total copies");
    }

    canBeBorrowed(): boolean {
        return this.availableCopies > 0;
    }

    borrowOne(): void {
        if (!this.canBeBorrowed()) throw new Error("No copies to borrow");
        this.availableCopies -= 1;
    }

    returnOne(): void {
        if (this.availableCopies >= this.totalCopies) {
            // Should not exceed total copies, but tolerate silently or throw
            throw new Error("All copies are already in library");
        }
        this.availableCopies += 1;
    }
}