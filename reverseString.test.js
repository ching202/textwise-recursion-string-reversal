const reverseString = require('./reverseString');

describe("Reverse String Recursive Function", () => {

  // Normal cases
  test("reverses a normal word", () => {
    expect(reverseString("hello")).toBe("olleh");
  });

  test("reverses another word", () => {
    expect(reverseString("textwise")).toBe("esiwtxet");
  });

  test("reverses numeric string", () => {
    expect(reverseString("12345")).toBe("54321");
  });

  // Edge cases
  test("handles empty string", () => {
    expect(reverseString("")).toBe("");
  });

  test("handles single character", () => {
    expect(reverseString("a")).toBe("a");
  });

  test("handles spaces", () => {
    expect(reverseString("a b")).toBe("b a");
  });

});
