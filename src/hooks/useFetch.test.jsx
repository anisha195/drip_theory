import { renderHook, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import useFetch from './useFetch.js';

afterEach(() => vi.restoreAllMocks());

describe('useFetch', () => {
  it('returns data on success', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => [{ id: 1 }],
    });

    const { result } = renderHook(() => useFetch('/x.json'));
    expect(result.current.status).toBe('loading');

    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.data).toEqual([{ id: 1 }]);
  });

  it('reports an error for a non-OK response and can retry', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockResolvedValueOnce({ ok: true, json: async () => ['recovered'] });

    const { result } = renderHook(() => useFetch('/x.json'));

    await waitFor(() => expect(result.current.status).toBe('error'));
    expect(result.current.error).toMatch(/500/);

    act(() => result.current.retry());

    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.data).toEqual(['recovered']);
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });

  it('aborts the request on unmount', () => {
    let signal;
    vi.spyOn(globalThis, 'fetch').mockImplementation((_url, opts) => {
      signal = opts.signal;
      return new Promise(() => {});
    });

    const { unmount } = renderHook(() => useFetch('/x.json'));
    unmount();
    expect(signal.aborted).toBe(true);
  });
});
