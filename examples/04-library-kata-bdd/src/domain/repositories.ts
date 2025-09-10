import { Book, BookId } from "./entities/Book";
import { Reader, ReaderId } from "./entities/Reader";
import { Loan, LoanId } from "./entities/Loan";
import { Reservation, ReservationId } from "./entities/Reservation";

export interface IBookRepository {
    findById(id: BookId): Promise<Book | null>;
    save(book: Book): Promise<void>;
    add(book: Book): Promise<void>;
}

export interface ILoanRepository {
    create(loan: Loan): Promise<void>;
    findActiveLoanByReaderAndBook(readerId: ReaderId, bookId: BookId): Promise<Loan | null>;
    findById(id: LoanId): Promise<Loan | null>;
    markReturned(loanId: LoanId, returnedAt?: Date): Promise<void>;
    findActiveLoansByBook(bookId: BookId): Promise<Loan[]>;
}

export interface IReservationRepository {
    add(reservation: Reservation): Promise<void>;
    findNextReservationForBook(bookId: BookId): Promise<Reservation | null>;
    remove(reservationId: ReservationId): Promise<void>;
    findAllForBook(bookId: BookId): Promise<Reservation[]>;
}