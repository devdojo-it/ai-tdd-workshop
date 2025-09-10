import {Given, Then, When} from "@cucumber/cucumber";
import assert from "node:assert";
import { CustomWorld } from "./world";
import { Library } from "../src/library";

Given<CustomWorld>('che il libro {string} è presente in archivio', function (title: string) {
    this.library = new Library();
    this.library.addBook(title, 0);
});

Given<CustomWorld>('che il libro {string} NON è presente in archivio', function (title: string) {
    this.library = new Library();
    // Do not add the book
    this.requestedTitle = title;
});

Given<CustomWorld>('il numero di copie del libro è pari a {int}', function (copies: number) {
    assert.ok(this.library);
    // If no borrow attempted yet, treat as setup; otherwise, assert
    if (!this.lastBorrowResult) {
        this.library.setCopies(copies);
    } else {
        assert.equal(this.library.copies(), copies);
    }
});

When<CustomWorld>("l'utente richiede il prestito del libro", function () {
    const title = this.requestedTitle ?? this.library!.currentTitle();
    const result = this.library!.borrow(title);
    this.lastBorrowResult = result;
});

Then<CustomWorld>('il libro viene consegnato', function () {
    assert.equal(this.lastBorrowResult?.status, 'delivered');
});

// Remove duplicate step to avoid ambiguity (Given handles both setup and assertion)

Then<CustomWorld>('il prestito non può essere effettuato', function () {
    assert.equal(this.lastBorrowResult?.status, 'rejected');
});

Then<CustomWorld>('il libro viene prenotato', function () {
    assert.equal(this.lastBorrowResult?.reserved, true);
});

