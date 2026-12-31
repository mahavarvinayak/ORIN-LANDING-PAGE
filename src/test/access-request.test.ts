import { describe, expect, it } from "vitest";

import { EMPTY_ACCESS_REQUEST, validateAccessRequest } from "@/lib/access-request";

describe("Access request validation", () => {
  it("asks for the required fields with the form's own messages", () => {
    const { errors } = validateAccessRequest(EMPTY_ACCESS_REQUEST);

    expect(errors).toEqual({
      name: "Enter your name.",
      email: "Enter an email address we can reply to.",
      company: "Enter your company.",
    });
  });

  it("trims what was typed and accepts a complete request", () => {
    const { data, errors } = validateAccessRequest({
      name: "  Ada Lovelace ",
      email: " ada@example.com ",
      company: " Analytical Engines ",
      message: " We sell to workshops. ",
      website: "",
    });

    expect(errors).toEqual({});
    expect(data).toEqual({
      name: "Ada Lovelace",
      email: "ada@example.com",
      company: "Analytical Engines",
      message: "We sell to workshops.",
      website: "",
    });
  });

  it("rejects a malformed email address", () => {
    const { errors } = validateAccessRequest({
      ...EMPTY_ACCESS_REQUEST,
      name: "Ada",
      email: "ada@example",
      company: "Engines",
    });

    expect(errors.email).toBe("Enter an email address we can reply to.");
  });
});
