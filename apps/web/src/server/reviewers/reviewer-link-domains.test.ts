import { describe, expect, it } from "vitest";

import { selectReviewerLinkDomains } from "./reviewer-link-domains";

const primary = { id: "p", isPrimary: true };
const altA = { id: "a", isPrimary: false };
const altB = { id: "b", isPrimary: false };
const projectDomains = [primary, altA, altB];

describe("selectReviewerLinkDomains", () => {
  it("returns the primary alone when only the primary is requested", () => {
    expect(selectReviewerLinkDomains(projectDomains, ["p"])).toEqual({
      ok: true,
      domains: [primary],
    });
  });

  it("keeps the project order with the primary first by default", () => {
    expect(selectReviewerLinkDomains(projectDomains, ["b", "p", "a"])).toEqual({
      ok: true,
      domains: [primary, altA, altB],
    });
  });

  it("ignores duplicate ids", () => {
    expect(selectReviewerLinkDomains(projectDomains, ["p", "a", "a"])).toEqual({
      ok: true,
      domains: [primary, altA],
    });
  });

  it("rejects a domain from another project", () => {
    const result = selectReviewerLinkDomains(projectDomains, ["p", "x"]);
    expect(result.ok).toBe(false);
  });

  it("allows a selection without the primary", () => {
    expect(selectReviewerLinkDomains(projectDomains, ["b"])).toEqual({
      ok: true,
      domains: [altB],
    });
  });

  it("falls back to the first selected domain when the primary is not selected", () => {
    expect(selectReviewerLinkDomains(projectDomains, ["b", "a"])).toEqual({
      ok: true,
      domains: [altA, altB],
    });
  });

  it("puts the chosen main domain first", () => {
    expect(
      selectReviewerLinkDomains(projectDomains, ["p", "a", "b"], "b"),
    ).toEqual({ ok: true, domains: [altB, primary, altA] });
  });

  it("rejects a main domain that is not selected", () => {
    const result = selectReviewerLinkDomains(projectDomains, ["p"], "a");
    expect(result.ok).toBe(false);
  });

  it("rejects an empty selection", () => {
    expect(selectReviewerLinkDomains(projectDomains, []).ok).toBe(false);
  });

  it("works for a project without a primary", () => {
    expect(selectReviewerLinkDomains([altA], ["a"])).toEqual({
      ok: true,
      domains: [altA],
    });
  });
});
