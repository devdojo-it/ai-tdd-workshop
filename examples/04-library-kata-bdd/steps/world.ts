import { IWorldOptions, World as CucumberWorld } from "@cucumber/cucumber";

export class CustomWorld extends CucumberWorld {
    envReady: boolean;

    constructor(options: IWorldOptions) {
        super(options);
        this.envReady = false; // initial state for each scenario
    }
}