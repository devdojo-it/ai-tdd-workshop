import { IBookRepository, ILoanRepository, IReservationRepository } from "../../domain/repositories";
import { ReturnRequest } from "../dtos";
import { NotFoundError } from "../../domain/errors";

export class ReturnBookUseCase {
    constructor(
        private bookRepo: IBookRepository,
        private loanRepo: ILoanRepository,
        private reservationRepo: IReservationRepository
    ) {}

    /**
     * Return: increments the book availableCopies.
     * If there is a reservation queue, the earliest reservation will be converted into a new loan
     * and the book won't be left as available for others.
     */
    async execute(req: ReturnRequest): Promise<void> {
        const loan = await this.loanRepo.findById(req.loanId);
        if (!loan) throw new NotFoundError("Loan not found");

        if (!loan.isActive()) {
            // nothing to do
            return;
        }

        // mark loan returned
        await this.loanRepo.markReturned(loan.id, new Date());

        const book = await this.bookRepo.findById(loan.bookId);
        if (!book) throw new NotFoundError("Book not found");

        // When a copy is returned, check reservations
        const nextReservation = await this.reservationRepo.findNextReservationForBook(book.id);
        if (!nextReservation) {
            // no reservations: make the copy available
            book.returnOne();
            await this.bookRepo.save(book);
            return;
        }

        // There is a reservation: immediately create a loan for the reserver.
        // Implementation detail: decrement or keep copies same? We treat it as:
        // - returned copy is immediately lent to reserver, so availableCopies remains unchanged.
        // Remove reservation and create new loan for the reserver.
        await this.reservationRepo.remove(nextReservation.id);

        // create new loan for reserver
        const { v4: uuidv4 } = await import("uuid"); // dynamic import to keep top-level clean
        const newLoanId = uuidv4();
        const newLoan = new (await import("../../domain/entities/Loan")).Loan(newLoanId, book.id, nextReservation.readerId, new Date());
        await this.loanRepo.create(newLoan);

        // Book availableCopies unchanged because returned copy was assigned.
    }
}