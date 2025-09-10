import { IWorldOptions, World as CucumberWorld } from "@cucumber/cucumber";
import { Library } from "../src/library";

export class CustomWorld extends CucumberWorld {
    envReady: boolean;
    library?: Library;
    requestedTitle?: string;
    lastBorrowResult?: { status: 'delivered' | 'rejected'; reserved?: boolean };

    constructor(options: IWorldOptions) {
        super(options);
        this.envReady = false; // initial state for each scenario
    }
}