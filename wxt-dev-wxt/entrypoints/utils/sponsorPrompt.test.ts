// @vitest-environment node
import { describe, it, expect, beforeEach } from 'vitest';
import { fakeBrowser } from 'wxt/testing';
import { getStorageItem } from '@/entrypoints/hooks/useStorage';
import { saveReviewAnswer } from './reviewPrompt';
import { WHATS_NEW_VERSION } from './whatsNew';
import {
  choosePrompt,
  type PromptState,
} from './sponsorPrompt';

const NOW = 1_800_000_000_000;
const chromeEnv = { isFirefox: false, extensionId: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa' };

const state = (over: Partial<PromptState> = {}): PromptState => ({
  claimedCount: 25,
  reviewAnswer: 'dismissed',
  whatsNewSeen: WHATS_NEW_VERSION,
  welcomePending: undefined,
  env: chromeEnv,
  ...over,
});

describe('choosePrompt', () => {
  it('shows the welcome card first while welcomePending', () => {
    expect(choosePrompt(state({ welcomePending: true }))).toBe('welcome');
    expect(choosePrompt(state({ welcomePending: true, whatsNewSeen: undefined }))).toBe('welcome');
    expect(choosePrompt(state({ welcomePending: true, claimedCount: 25 }))).toBe('welcome');
  });

  it('never shows the welcome card without welcomePending', () => {
    for (const welcomePending of [undefined, false, 'true']) {
      expect(choosePrompt(state({ welcomePending }))).not.toBe('welcome');
    }
  });

  it('asks for a review while unanswered', () => {
    expect(choosePrompt(state({ reviewAnswer: null }))).toBe('review');
  });

  it('shows nothing once answered', () => {
    expect(choosePrompt(state())).toBeNull();
  });

  it("shows what's new first to a user who updated, ahead of an unanswered review", () => {
    expect(choosePrompt(state({ whatsNewSeen: null, reviewAnswer: null, claimedCount: 5 })))
      .toBe('whatsNew');
  });

  it("shows what's new to a user who has claimed nothing yet", () => {
    expect(choosePrompt(state({ whatsNewSeen: null, claimedCount: 0 }))).toBe('whatsNew');
  });

  it("shows what's new again when a later release brings new notes", () => {
    expect(choosePrompt(state({ whatsNewSeen: '3.9' }))).toBe('whatsNew');
  });
});

describe('review answer persistence', () => {
  beforeEach(() => {
    fakeBrowser.reset();
  });

  it('records when the review prompt was answered', async () => {
    await saveReviewAnswer('rated', NOW);

    expect(await getStorageItem('reviewPrompt')).toBe('rated');
    expect(await getStorageItem('reviewPromptAnsweredAt')).toBe(NOW);
  });
});
