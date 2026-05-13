import { Contact } from '../../models/contact.model';

export interface ContactState {
  contacts: Contact[];
  loading: boolean;
  error: string[] | null;
}

export const initialContactState: ContactState = {
  contacts: [],
  loading: false,
  error: null,
};
