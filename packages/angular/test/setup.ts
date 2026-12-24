/* eslint-disable perfectionist/sort-imports -- the compiler must load before the Angular packages it compiles */
import "@angular/compiler";

import { TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { afterEach } from "vitest";



// Once for all files: they share a page.
if (!TestBed.platform) {
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
}

afterEach(() => TestBed.resetTestingModule());
