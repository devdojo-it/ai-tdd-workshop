import { IBookRepository, ILoanRepository, IReservationRepository } from "../domain/repositories";
import { Book } from "../domain/entities/Book";
import { Loan } from "../domain/entities/Loan";
import { Reservation } from "../domain/entities/Reservation";

export class InMemoryBookRepository implements IBookRepository {
    private items = new Map<string, Book>();

    async findById(id: string): Promise<Book | null> {
        return this.items.get(id) ?? null;
    }

    async save(book: Book): Promise<void> {
        this.items.set(book.id, book);
    }

    async add(book: Book): Promise<void> {
        if (this.items.has(book.id)) throw new Error("Book already exists");
        this.items.set(book.id, book);
    }

    // helper for tests
    all(): Book[] { return Array.from(this.items.values()); }
}

export class InMemoryLoanRepository implements ILoanRepository {
    private items = new Map<string, Loan>();

    async create(loan: Loan): Promise<void> {
        this.items.set(loan.id, loan);
    }

    async findActiveLoanByReaderAndBook(readerId: string, bookId: string): Promise<Loan | null> {
        for (const l of this.items.values()) {
            if (l.bookId === bookId && l.readerId === readerId && l.isActive()) return l;
        }
        return null;
    }

    async findById(id: string): Promise<Loan | null> {
        return this.items.get(id) ?? null;
    }

    async markReturned(loanId: string, returnedAt?: Date): Promise<void> {
        const loan = this.items.get(loanId);
        if (!loan) throw new Error("Loan not found");
        loan.markReturned(returnedAt);
        this.items.set(loan.id, loan);
    }

    async findActiveLoansByBook(bookId: string): Promise<Loan[]> {
        return Array.from(this.items.values()).filter(l => l.bookId === bookId && l.isActive());
    }

    // helper for tests
    all(): Loan[] { return Array.from(this.items.values()); }
}

export class InMemoryReservationRepository implements IReservationRepository {
    // Simple FIFO queue implemented as array
    private items: Reservation[] = [];

    async add(reservation: Reservation): Promise<void> {
        this.items.push(reservation);
    }

    async findNextReservationForBook(bookId: string): Promise<Reservation | null> {
        return this.items.find(r => r.bookId === bookId) ?? null;
    }

    async remove(reservationId: string): Promise<void> {
        this.items = this.items.filter(r => r.id !== reservationId);
    }

    async findAllForBook(bookId: string): Promise<Reservation[]> {
        return this.items.filter(r => r.bookId === bookId);
    }

    // helper
    all(): Reservation[] { return this.items.slice(); }
}