import { afterEach, describe, expect, it, vi } from 'vitest';
import { downloadOnDeviceModel, prewarmOnDevice } from './onDevice';

describe('downloadOnDeviceModel', () => {
  afterEach(() => {
    delete (globalThis as { LanguageModel?: unknown }).LanguageModel;
  });

  it('asks for the hybrid inputs, reports Chrome download progress, and closes the session', async () => {
    const destroy = vi.fn();
    const create = vi.fn(async (options: { monitor: (m: EventTarget) => void }) => {
      const monitor = new EventTarget();
      options.monitor(monitor);
      for (const loaded of [0, 0.5, 1]) monitor.dispatchEvent(Object.assign(new Event('downloadprogress'), { loaded }));
      return { destroy };
    });
    (globalThis as { LanguageModel?: unknown }).LanguageModel = { create };
    const progress: number[] = [];
    await downloadOnDeviceModel((f) => progress.push(f));
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        expectedInputs: [{ type: 'text', languages: ['en'] }, { type: 'image' }],
        expectedOutputs: [{ type: 'text', languages: ['en'] }],
      }),
    );
    expect(progress).toEqual([0, 0.5, 1]);
    expect(destroy).toHaveBeenCalledOnce();
  });

  it('rejects clearly without the Prompt API', async () => {
    await expect(downloadOnDeviceModel(() => {})).rejects.toThrow(/built-in AI/);
  });
});

describe('prewarmOnDevice', () => {
  afterEach(() => {
    delete (globalThis as { LanguageModel?: unknown }).LanguageModel;
  });

  it('opens a session with the same inputs as the hybrid model and destroys it on cleanup', async () => {
    const destroy = vi.fn();
    const create = vi.fn(async () => ({ destroy }));
    (globalThis as { LanguageModel?: unknown }).LanguageModel = { create };
    const dispose = prewarmOnDevice(true);
    await Promise.resolve();
    await Promise.resolve();
    expect(create).toHaveBeenCalledWith({
      expectedInputs: [{ type: 'text', languages: ['en'] }, { type: 'image' }],
      expectedOutputs: [{ type: 'text', languages: ['en'] }],
    });
    dispose();
    expect(destroy).toHaveBeenCalledOnce();
  });

  it('is a no-op without the Prompt API, and never throws', async () => {
    expect(() => prewarmOnDevice(false)()).not.toThrow();
    (globalThis as { LanguageModel?: unknown }).LanguageModel = { create: () => Promise.reject(new Error('NotAllowedError')) };
    const dispose = prewarmOnDevice(false);
    await Promise.resolve();
    expect(() => dispose()).not.toThrow();
  });
});
