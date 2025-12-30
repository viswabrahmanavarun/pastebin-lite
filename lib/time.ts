export function getNowMs(
  req?: { headers?: { get(name: string): string | null } }
): number {
  if (process.env.TEST_MODE === "1" && req?.headers) {
    const testNow = req.headers.get("x-test-now-ms");
    if (testNow) {
      const parsed = Number(testNow);
      if (!Number.isNaN(parsed)) {
        return parsed;
      }
    }
  }

  return Date.now();
}
