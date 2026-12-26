import { describe, it, expect } from 'vitest';
import { builderReducer, type BuilderState } from '../context/BuilderContext';
import { MAX_TEMPLATES_PER_TYPE, initialSchema } from '../types/schema';

function createInitialState(): BuilderState {
  return {
    past: [],
    present: structuredClone(initialSchema),
    future: [],
    activePageType: 'home',
    selectedSectionId: initialSchema.sections[0].id,
  };
}

describe('builderReducer v9 multi-template', () => {
  it('creates custom templates up to MAX_TEMPLATES_PER_TYPE (10)', () => {
    let state = createInitialState();
    for (let i = 0; i < 12; i++) {
      state = builderReducer(state, {
        type: 'CREATE_TEMPLATE',
        pageType: 'collection',
        name: `Collection ${i + 1}`,
      });
    }
    expect(state.present.templates.collection.length).toBe(MAX_TEMPLATES_PER_TYPE);
  });

  it('switches page types and preserves independent templates', () => {
    const state = createInitialState();
    const next = builderReducer(state, { type: 'SET_PAGE_TYPE', pageType: 'product' });
    expect(next.activePageType).toBe('product');
    expect(next.present.templates.product.length).toBeGreaterThanOrEqual(1);
  });

  it('renames and deletes a template safely (never below 1)', () => {
    let state = createInitialState();
    state = builderReducer(state, { type: 'CREATE_TEMPLATE', pageType: 'home', name: 'Promo Home' });
    const createdId = state.present.activeTemplateIds.home;
    state = builderReducer(state, { type: 'RENAME_TEMPLATE', pageType: 'home', templateId: createdId, name: 'Festive Home' });
    expect(state.present.templates.home.find((t) => t.id === createdId)?.name).toBe('Festive Home');

    state = builderReducer(state, { type: 'DELETE_TEMPLATE', pageType: 'home', templateId: createdId });
    expect(state.present.templates.home.length).toBe(1);

    // Attempting to delete the last remaining template is a no-op
    const lastId = state.present.templates.home[0].id;
    state = builderReducer(state, { type: 'DELETE_TEMPLATE', pageType: 'home', templateId: lastId });
    expect(state.present.templates.home.length).toBe(1);
  });
});
