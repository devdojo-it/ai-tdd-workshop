export type BorrowResult = { status: 'delivered' | 'rejected'; reserved?: boolean };

type BookRecord = {
    title: string;
    copies: number;
    reserved: boolean;
};

export class Library {
    private current: BookRecord | null = null;

    addBook(title: string, copies: number): void {
        this.current = { title, copies, reserved: false };
    }

    setCopies(copies: number): void {
        if (!this.current) throw new Error('No book set');
        this.current.copies = copies;
    }

    copies(): number {
        if (!this.current) throw new Error('No book set');
        return this.current.copies;
    }

    currentTitle(): string {
        if (!this.current) throw new Error('No book set');
        return this.current.title;
    }

    borrow(title: string): BorrowResult {
        // Book not in archive
        if (!this.current || this.current.title !== title) {
            return { status: 'rejected' };
        }

        // Book present but no copies -> reserve
        if (this.current.copies === 0) {
            this.current.reserved = true;
            return { status: 'rejected', reserved: true };
        }

        // Deliver a copy
        this.current.copies -= 1;
        return { status: 'delivered' };
    }
}


