import { IBookRepository, IReservationRepository } from "../../domain/repositories";
import { ReserveRequest } from "../dtos";
import { NotFoundError } from "../../domain/errors";
import { Reservation } from "../../domain/entities/Reservation";
import { v4 as uuidv4 } from "uuid";

export class ReserveBookUseCase {
    constructor(private bookRepo: IBookRepository, private reservationRepo: IReservationRepository) {}

    async execute(req: ReserveRequest): Promise<{ reservationId: string }> {
        const book = await this.bookRepo.findById(req.bookId);
        if (!book) throw new NotFoundError("Book not found");

        const reservation = new Reservation(uuidv4(), req.bookId, req.readerId, new Date());
        await this.reservationRepo.add(reservation);

        return { reservationId: reservation.id };
    }
}