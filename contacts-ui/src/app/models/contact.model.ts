export interface Contact {
  id: string;
  firstName: string;
  surname: string;
  dateOfBirth: string;
  address: string;
  phoneNumber: string;
  iban: string;
}

export interface CreateContactRequest {
  firstName: string;
  surname: string;
  dateOfBirth: string;
  address: string;
  phoneNumber: string;
  iban: string;
}

export interface UpdateContactRequest {
  firstName?: string | null;
  surname?: string | null;
  dateOfBirth?: string | null;
  address?: string | null;
  phoneNumber?: string | null;
  iban?: string | null;
}
