import { Given, When, Then } from "@cucumber/cucumber";
import * as assert from "assert";
import { CustomWorld } from "./world";

Given<CustomWorld>("the environment is ready", function () {
    this.envReady = true;
});

When<CustomWorld>("I run cucumber", function () {
    // We could track additional flags if needed
});

Then<CustomWorld>("the test should pass", function () {
    assert.strictEqual(this.envReady, true);
});