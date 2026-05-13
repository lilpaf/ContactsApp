import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ContactState } from './contact.state';

export const selectContactState = createFeatureSelector<ContactState>('contacts');

export const selectAllContacts = createSelector(selectContactState, (state) => state.contacts);
export const selectContactsLoading = createSelector(selectContactState, (state) => state.loading);
export const selectContactsError = createSelector(selectContactState, (state) => state.error);
