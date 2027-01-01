import { afterEach, expect, test, vi } from 'vitest';
import plugin from '../index.ts';

afterEach(() => vi.unstubAllGlobals());

const context = { secrets: { apiKey: 'fixture-key' } } as never;
const images = ['https://example.com/1.png', 'https://example.com/2.png', 'https://example.com/3.png'];

function mockAcceptedTask() {
  const fetch = vi.fn().mockResolvedValue(Response.json({ task_id: 'fixture-task', status: 'pending' }));
  vi.stubGlobal('fetch', fetch);
  return fetch;
}

test('host generation applies the declared text defaults once', async () => {
  const fetch = mockAcceptedTask();
  const result = await plugin.getToolHandler('generate')!.handler({ prompt: '  A slow orbit  ' } as never, context);
  expect(result).toMatchObject({ taskId: 'fixture-task', status: 'pending' });
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(fetch.mock.calls[0][0]).toBe('https://api.acedata.cloud/veo/videos');
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({
    prompt: 'A slow orbit', model: 'veo31-fast', aspect_ratio: '16:9', action: 'text2video', async: true
  });
});

test('host preserves explicit image mode and options', async () => {
  const fetch = mockAcceptedTask();
  await plugin.getToolHandler('generate')!.handler({
    prompt: 'Animate', action: 'image2video', model: 'veo31', aspect_ratio: '9:16', imageUrls: images.slice(0, 2)
  } as never, context);
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({
    prompt: 'Animate', model: 'veo31', aspect_ratio: '9:16', action: 'image2video', image_urls: images.slice(0, 2), async: true
  });
});

test('ingredient action accepts three images even when the default model field is used', async () => {
  const fetch = mockAcceptedTask();
  await plugin.getToolHandler('generate')!.handler({
    prompt: 'Combine', action: 'ingredients2video', imageUrls: images
  } as never, context);
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({
    prompt: 'Combine', model: 'veo31-fast', aspect_ratio: '16:9', action: 'ingredients2video', image_urls: images, async: true
  });
});

test.each([
  { prompt: 'Animate', action: 'image2video', imageUrls: images },
  { prompt: 'Combine', action: 'ingredients2video', imageUrls: [...images, 'https://example.com/4.png'] },
  { prompt: 'Animate', action: 'image2video' },
  { prompt: 'Animate', model: 'veo31-fast-ingredients', action: 'text2video' }
])('host rejects incompatible reference input before sending: %o', async (input) => {
  const fetch = vi.fn();
  vi.stubGlobal('fetch', fetch);
  await expect(plugin.getToolHandler('generate')!.handler(input as never, context)).rejects.toThrow();
  expect(fetch).not.toHaveBeenCalled();
});

test('host validates and trims existing task IDs before retrieval', async () => {
  const fetch = mockAcceptedTask();
  await plugin.getToolHandler('retrieveTask')!.handler({ taskId: '  task-1  ' } as never, context);
  expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ action: 'retrieve', id: 'task-1' });
  await expect(plugin.getToolHandler('retrieveTasks')!.handler({
    taskIds: Array.from({ length: 21 }, (_, i) => `task-${i}`)
  } as never, context)).rejects.toThrow();
  expect(fetch).toHaveBeenCalledTimes(1);
});
