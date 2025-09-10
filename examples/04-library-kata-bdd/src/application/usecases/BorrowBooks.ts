import { IBookRepository, ILoanRepository, IReservationRepository } from "../../domain/repositories";
import { BorrowRequest } from "../dtos";
import { NotFoundError, CopiesUnavailableError, AlreadyLoanedError } from "../../domain/errors";
import { Loan } from "../../domain/entities/Loan";
import { v4 as uuidv4 } from "uuid";

export class BorrowBookUseCase {
    constructor(
        private bookRepo: IBookRepository,
        private loanRepo: ILoanRepository,
        private reservationRepo: IReservationRepository
    ) {}

    async execute(req: BorrowRequest): Promise<{ loanId: string }> {
        const book = await this.bookRepo.findById(req.bookId);
        if (!book) throw new NotFoundError("Book not found");

        // Check whether reader already has active loan for this book
        const existingLoan = await this.loanRepo.findActiveLoanByReaderAndBook(req.readerId, req.bookId);
        if (existingLoan) throw new AlreadyLoanedError("Reader already has this book loaned");

        if (!book.canBeBorrowed()) {
            // copies zero -> cannot borrow
            throw new CopiesUnavailableError("No copies available; you may reserve");
        }

        // decrement copy
        book.borrowOne();
        await this.bookRepo.save(book);

        const loan = new Loan(uuidv4(), req.bookId, req.readerId, new Date());
        await this.loanRepo.create(loan);

        return { loanId: loan.id };
    }
}