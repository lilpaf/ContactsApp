import { createReducer, on } from '@ngrx/store';
import { initialContactState, ContactState } from './contact.state';
import * as ContactActions from './contact.actions';

export const contactReducer = createReducer<ContactState>(
  initialContactState,

  on(ContactActions.loadContacts, (state) => ({ ...state, loading: true, error: null })),
  on(ContactActions.loadContactsSuccess, (state, { contacts }) => ({
    ...state,
    loading: false,
    contacts,
  })),
  on(ContactActions.loadContactsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(ContactActions.createContact, (state) => ({ ...state, loading: true, error: null })),
  on(ContactActions.createContactSuccess, (state, { contact }) => ({
    ...state,
    loading: false,
    contacts: [...state.contacts, contact],
  })),
  on(ContactActions.createContactFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(ContactActions.updateContact, (state) => ({ ...state, loading: true, error: null })),
  on(ContactActions.updateContactSuccess, (state, { contact }) => ({
    ...state,
    loading: false,
    contacts: state.contacts.map((c) => (c.id === contact.id ? contact : c)),
  })),
  on(ContactActions.updateContactFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  on(ContactActions.deleteContact, (state) => ({ ...state, loading: true, error: null })),
  on(ContactActions.deleteContactSuccess, (state, { id }) => ({
    ...state,
    loading: false,
    contacts: state.contacts.filter((c) => c.id !== id),
  })),
  on(ContactActions.deleteContactFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
);
