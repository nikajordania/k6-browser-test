// k6-testing.d.ts

/**
 * Configuration options for retrying assertions.
 */
export interface ExpectConfig {
    /**
     * How long to retry for (in milliseconds).
     * Default: 5000 ms. :contentReference[oaicite:1]{index=1}
     */
    timeout?: number;

    /**
     * Polling interval between retries (in milliseconds).
     * Default: 100 ms. :contentReference[oaicite:2]{index=2}
     */
    interval?: number;

    /**
     * Whether output should be colorized.
     * Default: true. :contentReference[oaicite:3]{index=3}
     */
    colorize?: boolean;

    /**
     * Display mode for assertion messages.
     * "pretty" (default) or "inline". :contentReference[oaicite:4]{index=4}
     */
    display?: "pretty" | "inline";

    /**
     * Behavior for soft assertions.
     * - "fail": mark test as failed but continue. (default)
     * - "throw": throw an exception immediately. :contentReference[oaicite:5]{index=5}
     */
    softMode?: "fail" | "throw";
}

/**
 * Basic interface for non-retrying assertion matchers.
 */
export interface NonRetryingMatchers<T> {
    toBe(expected: T): void;
    toEqual(expected: any): void;
    toBeTruthy(): void;
    toBeFalsy(): void;
    toBeDefined(): void;
    toBeUndefined(): void;
    toBeNull(): void;
    toBeNaN(): void;
    toBeGreaterThan(expected: number): void;
    toBeGreaterThanOrEqual(expected: number): void;
    toBeLessThan(expected: number): void;
    toBeLessThanOrEqual(expected: number): void;
    toBeCloseTo(expected: number, precision?: number): void;
    toContain(expected: any): void;
    toContainEqual(expected: any): void;
    toHaveLength(expected: number): void;
    toHaveProperty(path: string, value?: any): void;
    toBeInstanceOf(constructor: Function): void;
    // You can extend with more if needed.
}

/**
 * Interface for retrying (async) matchers.
 * These typically apply to browser / locator assertions or other async conditions.
 */
export interface RetryingMatchers<T> {
    toBeVisible(config?: ExpectConfig): Promise<void>;
    toBeHidden(config?: ExpectConfig): Promise<void>;
    toHaveText(expected: string | RegExp, config?: ExpectConfig): Promise<void>;
    toHaveValue(expected: string, config?: ExpectConfig): Promise<void>;
    toHaveAttribute(
        name: string,
        value?: string | RegExp,
        config?: ExpectConfig
    ): Promise<void>;
    toBeEnabled(config?: ExpectConfig): Promise<void>;
    toBeDisabled(config?: ExpectConfig): Promise<void>;
    toBeChecked(config?: ExpectConfig): Promise<void>;
    toBeEmpty(config?: ExpectConfig): Promise<void>;
    toBeEditable(config?: ExpectConfig): Promise<void>;
    // Page-level / context-level matchers:
    toHaveTitle(expected: string | RegExp, config?: ExpectConfig): Promise<void>;
    // There may be more (depending on future versions)
}

/**
 * Combined matcher interface (non-retrying + retrying).
 */
export interface Expectation<T> {
    /** Negation: invert the assertion */
    not: Expectation<T>;

    // Non-retrying matchers:
    toBe: (expected: T) => void;
    toEqual: (expected: any) => void;
    toBeTruthy: () => void;
    toBeFalsy: () => void;
    toBeDefined: () => void;
    toBeUndefined: () => void;
    toBeNull: () => void;
    toBeNaN: () => void;
    toBeGreaterThan: (expected: number) => void;
    toBeGreaterThanOrEqual: (expected: number) => void;
    toBeLessThan: (expected: number) => void;
    toBeLessThanOrEqual: (expected: number) => void;
    toBeCloseTo: (expected: number, precision?: number) => void;
    toContain: (expected: any) => void;
    toContainEqual: (expected: any) => void;
    toHaveLength: (expected: number) => void;
    toHaveProperty: (path: string, value?: any) => void;
    toBeInstanceOf: (constructor: Function) => void;

    // Retrying (async) matchers:
    toBeVisible: (config?: ExpectConfig) => Promise<void>;
    toBeHidden: (config?: ExpectConfig) => Promise<void>;
    toHaveText: (expected: string | RegExp, config?: ExpectConfig) => Promise<void>;
    toHaveValue: (expected: string, config?: ExpectConfig) => Promise<void>;
    toHaveAttribute: (
        name: string,
        value?: string | RegExp,
        config?: ExpectConfig
    ) => Promise<void>;
    toBeEnabled: (config?: ExpectConfig) => Promise<void>;
    toBeDisabled: (config?: ExpectConfig) => Promise<void>;
    toBeChecked: (config?: ExpectConfig) => Promise<void>;
    toBeEmpty: (config?: ExpectConfig) => Promise<void>;
    toBeEditable: (config?: ExpectConfig) => Promise<void>;
    toHaveTitle: (expected: string | RegExp, config?: ExpectConfig) => Promise<void>;

    // You could theoretically add more if the library supports more matchers in newer versions.
}

/**
 * The `expect` function.
 */
export interface ExpectFn {
    /**
     * Call with a value to get an Expectation.
     * @param actual The value under test.
     * @param message Optional custom message for failures.
     */
        <T>(actual: T, message?: string): Expectation<T>;

    /**
     * Create a new configured `expect` instance.
     * @param config The config (timeout, interval, color, display, softMode)
     */
    configure(config: ExpectConfig): ExpectFn;

    /**
     * A shortcut for soft assertions: returns a version of `expect` that
     * uses soft-mode (so failures do not immediately throw, but mark the test).
     */
    soft: ExpectFn;
}

/**
 * The exported `expect` from k6-testing.
 */
export const expect: ExpectFn;
