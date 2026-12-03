import { describe, it, expect } from "vitest";
import { signInMessage } from "../src/lib/sign-in-message";

describe("refused sign-in", () => {
  it("says a wrong email or password the same way", () => {
    expect(
      signInMessage({ status: 401, code: "INVALID_EMAIL_OR_PASSWORD" }),
    ).toMatch(/^Wrong email or password/);
    expect(signInMessage({ status: 400, code: "INVALID_EMAIL" })).toMatch(
      /^Wrong email or password/,
    );
  });
  it("names an unverified email and too many tries", () => {
    expect(signInMessage({ status: 403, code: "EMAIL_NOT_VERIFIED" })).toMatch(
      /^Verify your email first/,
    );
    expect(signInMessage({ status: 429 })).toMatch(/^Too many tries/);
  });
  it("does not blame the password for other failures", () => {
    for (const error of [
      { status: 500 },
      { status: 503 },
      { status: 403, code: "INVALID_ORIGIN" },
    ])
      expect(signInMessage(error)).toMatch(/^Something went wrong on our side/);
  });
});
