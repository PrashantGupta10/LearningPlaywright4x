import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
} from '@playwright/test/reporter';

type TestSummary = {
  title: string;
  status: TestResult['status'];
  duration: number;
};

class CustomReporter implements Reporter {
  private readonly results = new Map<string, TestSummary>();

  onBegin(config: FullConfig, suite: Suite): void {
    console.log(
      `Running ${suite.allTests().length} test(s) with ${config.workers} worker(s).`,
    );
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    this.results.set(test.id, {
      title: test.title,
      status: result.status,
      duration: result.duration,
    });

    console.log(
      `[${result.status.toUpperCase()}] ${test.title} (${result.duration} ms)`,
    );
  }

  onEnd(result: FullResult): void {
    const summaries = [...this.results.values()];
    const passed = summaries.filter((test) => test.status === 'passed').length;
    const skipped = summaries.filter((test) => test.status === 'skipped').length;
    const failed = summaries.length - passed - skipped;

    console.log(
      `Test run ${result.status}: ${summaries.length} total, ${passed} passed, ${failed} failed, ${skipped} skipped.`,
    );
  }
}

export default CustomReporter;
