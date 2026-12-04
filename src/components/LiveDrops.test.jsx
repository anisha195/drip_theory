import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import LiveDrops from './LiveDrops.jsx';
import site from '../data/site.json';

const data = site.drops;

afterEach(() => vi.restoreAllMocks());

describe('LiveDrops', () => {
  it('shows the empty state when there are no drops', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => [] });
    render(<LiveDrops data={data} />);
    expect(await screen.findByText(data.empty)).toBeInTheDocument();
  });

  it('renders drops with their status', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => [
        { id: 'a', name: 'Test Drop', status: 'soldout', stock: 0, dropsAt: '2027-01-01T00:00:00Z' },
      ],
    });
    render(<LiveDrops data={data} />);
    expect(await screen.findByText('Test Drop')).toBeInTheDocument();
    expect(screen.getByText(data.statusLabels.soldout)).toBeInTheDocument();
  });

  it('shows an error and retries when the user presses the button', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({ ok: false, status: 503 })
      .mockResolvedValueOnce({ ok: true, json: async () => [] });

    render(<LiveDrops data={data} />);

    expect(await screen.findByRole('alert')).toHaveTextContent(data.errorTitle);
    fireEvent.click(screen.getByRole('button', { name: data.retry }));

    await waitFor(() => expect(screen.getByText(data.empty)).toBeInTheDocument());
    expect(fetchSpy).toHaveBeenCalledTimes(2);
  });
});
