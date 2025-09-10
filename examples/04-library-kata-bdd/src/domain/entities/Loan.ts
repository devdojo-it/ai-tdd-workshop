import { BookId } from "./Book";
import { ReaderId } from "./Reader";

export type LoanId = string;

export class Loan {
    constructor(
        public id: LoanId,
        public bookId: BookId,
        public readerId: ReaderId,
        public borrowedAt: Date,
        public returnedAt?: Date
    ) {}

    isActive(): boolean {
        return this.returnedAt === undefined;
    }

    markReturned(at: Date = new Date()): void {
        if (!this.isActive()) throw new Error("Loan already returned");
        this.returnedAt = at;
    }
}