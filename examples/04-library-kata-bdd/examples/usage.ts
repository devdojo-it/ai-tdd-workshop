import { InMemoryBookRepository, InMemoryLoanRepository, InMemoryReservationRepository } from "../src/test-helpers/InMemoryRepositories";
import { Book } from "../src/domain/entities/Book";
import { BorrowBookUseCase } from "../src/application/usecases/BorrowBooks";
import { ReserveBookUseCase } from "../src/application/usecases/ReserveBooks";
import { ReturnBookUseCase } from "../src/application/usecases/ReturnBooks";

async function main() {
    const bookRepo = new InMemoryBookRepository();
    const loanRepo = new InMemoryLoanRepository();
    const reservationRepo = new InMemoryReservationRepository();

    // seed a book with 1 copy
    const book = new Book("book-1", "Il Nome della Rosa", "Umberto Eco", 1, 1);
    await bookRepo.add(book);

    const borrowUC = new BorrowBookUseCase(bookRepo, loanRepo, reservationRepo);
    const reserveUC = new ReserveBookUseCase(bookRepo, reservationRepo);
    const returnUC = new ReturnBookUseCase(bookRepo, loanRepo, reservationRepo);

    // reader A borrows
    const res = await borrowUC.execute({ bookId: "book-1", readerId: "reader-A" });
    console.log("Loan created:", res.loanId);

    // now copies = 0
    console.log("Available after borrow:", (await bookRepo.findById("book-1"))?.availableCopies);

    // reader B tries to borrow -> should throw CopiesUnavailableError
    try {
        await borrowUC.execute({ bookId: "book-1", readerId: "reader-B" });
    } catch (err) {
        console.log("Borrow attempt by B failed:", err.message);
    }

    // reader B reserves
    const r = await reserveUC.execute({ bookId: "book-1", readerId: "reader-B" });
    console.log("Reservation created for B:", r.reservationId);

    // A returns -> should auto-lend to B (reservation)
    await returnUC.execute({ loanId: res.loanId });
    console.log("After return + auto-lend, active loans:", (await loanRepo.all()).filter(l => l.isActive()).map(l => ({id: l.id, reader: l.readerId})));
    console.log("Available copies:", (await bookRepo.findById("book-1"))?.availableCopies);
}

main().catch(console.error);