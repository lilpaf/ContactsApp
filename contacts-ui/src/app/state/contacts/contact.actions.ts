import { createAction, props } from '@ngrx/store';
import { CreateContactRequest, Contact, UpdateContactRequest } from '../../models/contact.model';

export const loadContacts = createAction('[Contacts list] Load Contacts');

export const loadContactsSuccess = createAction(
  '[Contacts list] Load Contacts Success',
  props<{ contacts: Contact[] }>(),
);

export const loadContactsFailure = createAction(
  '[Contacts list] Load Contacts Failure',
  props<{ error: string[] }>(),
);

export const createContact = createAction(
  '[Contacts form] Create Contact',
  props<{ request: CreateContactRequest }>(),
);

export const createContactSuccess = createAction(
  '[Contacts form] Create Contact Success',
  props<{ contact: Contact }>(),
);

export const createContactFailure = createAction(
  '[Contacts form] Create Contact Failure',
  props<{ error: string[] }>(),
);

export const updateContact = createAction(
  '[Contacts form] Update Contact',
  props<{ id: string; request: UpdateContactRequest }>(),
);

export const updateContactSuccess = createAction(
  '[Contacts form] Update Contact Success',
  props<{ contact: Contact }>(),
);

export const updateContactFailure = createAction(
  '[Contacts form] Update Contact Failure',
  props<{ error: string[] }>(),
);

export const deleteContact = createAction(
  '[Contacts list] Delete Contact',
  props<{ id: string }>(),
);

export const deleteContactSuccess = createAction(
  '[Contacts list] Delete Contact Success',
  props<{ id: string }>(),
);

export const deleteContactFailure = createAction(
  '[Contacts list] Delete Contact Failure',
  props<{ error: string[] }>(),
);
