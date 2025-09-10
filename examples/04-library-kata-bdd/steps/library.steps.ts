import { Given, When, Then } from "@cucumber/cucumber";
import { strict as assert } from "assert";

import { InMemoryBookRepository, InMemoryLoanRepository, InMemoryReservationRepository } from "../src/test-helpers/InMemoryRepositories";
import { Book } from "../src/domain/entities/Book";
import { BorrowBookUseCase } from "../src/application/usecases/BorrowBooks";
import { ReserveBookUseCase } from "../src/application/usecases/ReserveBooks";
import { ReturnBookUseCase } from "../src/application/usecases/ReturnBooks";
import { CopiesUnavailableError } from "../src/domain/errors";

interface WorldContext {
    bookRepo: InMemoryBookRepository;
    loanRepo: InMemoryLoanRepository;
    reservationRepo: InMemoryReservationRepository;
    borrowUC: BorrowBookUseCase;
    reserveUC: ReserveBookUseCase;
    returnUC: ReturnBookUseCase;
    lastError?: Error;
    lastLoanId?: string;
}

const world: WorldContext = {
    bookRepo: new InMemoryBookRepository(),
    loanRepo: new InMemoryLoanRepository(),
    reservationRepo: new InMemoryReservationRepository(),
    borrowUC: undefined!,
    reserveUC: undefined!,
    returnUC: undefined!,
};

function resetWorld() {
    world.bookRepo = new InMemoryBookRepository();
    world.loanRepo = new InMemoryLoanRepository();
    world.reservationRepo = new InMemoryReservationRepository();
    world.borrowUC = new BorrowBookUseCase(world.bookRepo, world.loanRepo, world.reservationRepo);
    world.reserveUC = new ReserveBookUseCase(world.bookRepo, world.reservationRepo);
    world.returnUC = new ReturnBookUseCase(world.bookRepo, world.loanRepo, world.reservationRepo);
    world.lastError = undefined;
    world.lastLoanId = undefined;
}

Given("a book {string} titled {string} with {int} copies", async function (id: string, title: string, copies: number) {
    resetWorld();
    const book = new Book(id, title, "unknown", copies, copies);
    await world.bookRepo.add(book);
});

When("reader {string} borrows the book {string}", async function (readerId: string, bookId: string) {
    try {
        const res = await world.borrowUC.execute({ readerId, bookId });
        world.lastLoanId = res.loanId;
    } catch (err: any) {
        world.lastError = err;
    }
});

When("reader {string} tries to borrow the book {string}", async function (readerId: string, bookId: string) {
    try {
        await world.borrowUC.execute({ readerId, bookId });
    } catch (err: any) {
        world.lastError = err;
    }
});

When("reader {string} reserves the book {string}", async function (readerId: string, bookId: string) {
    try {
        const res = await world.reserveUC.execute({ readerId, bookId });
        // we don’t need to store it, repos keep it
    } catch (err: any) {
        world.lastError = err;
    }
});

When("reader {string} returns the book {string}", async function (readerId: string, bookId: string) {
    const allLoans = world.loanRepo.all();
    const loan = allLoans.find(l => l.readerId === readerId && l.bookId === bookId && l.isActive());
    assert.ok(loan, "Expected an active loan to return");
    await world.returnUC.execute({ loanId: loan!.id });
});

Then("the loan should be created for reader {string}", async function (readerId: string) {
    assert.ok(world.lastLoanId, "No loan was created");
    const loan = await world.loanRepo.findById(world.lastLoanId!);
    assert.equal(loan?.readerId, readerId);
});

Then("the book {string} should have {int} copies available", async function (bookId: string, expected: number) {
    const book = await world.bookRepo.findById(bookId);
    assert.equal(book?.availableCopies, expected);
});

Then("the borrow should fail with {string}", function (errorName: string) {
    assert.ok(world.lastError, "Expected an error");
    assert.equal(world.lastError!.name, errorName);
});

Then("a reservation should exist for reader {string} and book {string}", async function (readerId: string, bookId: string) {
    const reservations = await world.reservationRepo.findAllForBook(bookId);
    const found = reservations.some(r => r.readerId === readerId);
    assert.ok(found, `Expected a reservation for reader ${readerId}`);
});

Then("the active loan should be for reader {string}", async function (readerId: string) {
    const active = world.loanRepo.all().filter(l => l.isActive());
    assert.equal(active.length, 1);
    assert.equal(active[0].readerId, readerId);
});