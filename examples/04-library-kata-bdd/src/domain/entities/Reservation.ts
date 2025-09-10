import { BookId } from "./Book";
import { ReaderId } from "./Reader";

export type ReservationId = string;

export class Reservation {
    constructor(
        public id: ReservationId,
        public bookId: BookId,
        public readerId: ReaderId,
        public reservedAt: Date
    ) {}
}