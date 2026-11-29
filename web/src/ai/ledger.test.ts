import { afterEach, describe, expect, it, vi } from 'vitest';

const addDoc = vi.fn(async () => undefined);
vi.mock('firebase/firestore', () => ({
  addDoc: (...args: unknown[]) => addDoc(...(args as [])),
  collection: vi.fn(() => 'events'),
  Timestamp: { now: () => 'now' },
}));
vi.mock('../firebase/client', () => ({ getDb: () => 'db' }));

const { logInferenceEvent } = await import('./ledger');
const event = { feature: 'triage' as const, source: 'IN_CLOUD' as const, latencyMs: 1234.4, ok: true };

describe('ledger', () => {
  afterEach(() => {
    addDoc.mockClear();
    Object.defineProperty(navigator, 'webdriver', { value: false, configurable: true });
  });

  it('writes metadata for people', async () => {
    Object.defineProperty(navigator, 'webdriver', { value: false, configurable: true });
    await logInferenceEvent('demo', event);
    expect(addDoc).toHaveBeenCalledWith('events', expect.objectContaining({ feature: 'triage', platform: 'web', latencyMs: 1234 }));
  });

  it("doesn't write rows for automated browsers (smoke tests, CI)", async () => {
    Object.defineProperty(navigator, 'webdriver', { value: true, configurable: true });
    await logInferenceEvent('demo', event);
    expect(addDoc).not.toHaveBeenCalled();
  });
});
