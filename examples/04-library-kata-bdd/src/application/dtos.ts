import { BookId } from "../domain/entities/Book";
import { ReaderId } from "../domain/entities/Reader";

export interface BorrowRequest {
    bookId: BookId;
    readerId: ReaderId;
}

export interface ReserveRequest {
    bookId: BookId;
    readerId: ReaderId;
}

export interface ReturnRequest {
    loanId: string;
}