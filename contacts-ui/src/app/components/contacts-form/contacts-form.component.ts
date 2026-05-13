import { Component, inject, input, output, effect, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Actions, ofType } from '@ngrx/effects';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { InputGroupModule } from 'primeng/inputgroup';
import { DatePicker } from 'primeng/datepicker';
import { Contact, UpdateContactRequest } from '../../models/contact.model';
import * as ContactActions from '../../state/contacts/contact.actions';

@Component({
  selector: 'contacts-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    DialogModule,
    InputGroupModule,
    DatePicker,
  ],
  templateUrl: './contacts-form.component.html',
})
export class ContactFormComponent {
  private readonly store = inject(Store);
  private readonly fb = inject(FormBuilder);
  private readonly actions$ = inject(Actions);

  visible = input<boolean>(false);
  contact = input<Contact | null>(null);
  saved = output<void>();
  closed = output<void>();

  serverError = signal<string[] | null>(null);

  readonly maxDate: Date = (() => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    d.setHours(0, 0, 0, 0);
    return d;
  })();

  readonly countryCodes = [
    { code: '+1', label: '+1 (US/CA)' },
    { code: '+7', label: '+7 (RU)' },
    { code: '+27', label: '+27 (ZA)' },
    { code: '+31', label: '+31 (NL)' },
    { code: '+32', label: '+32 (BE)' },
    { code: '+33', label: '+33 (FR)' },
    { code: '+34', label: '+34 (ES)' },
    { code: '+36', label: '+36 (HU)' },
    { code: '+39', label: '+39 (IT)' },
    { code: '+40', label: '+40 (RO)' },
    { code: '+41', label: '+41 (CH)' },
    { code: '+43', label: '+43 (AT)' },
    { code: '+44', label: '+44 (GB)' },
    { code: '+45', label: '+45 (DK)' },
    { code: '+46', label: '+46 (SE)' },
    { code: '+47', label: '+47 (NO)' },
    { code: '+48', label: '+48 (PL)' },
    { code: '+49', label: '+49 (DE)' },
    { code: '+52', label: '+52 (MX)' },
    { code: '+55', label: '+55 (BR)' },
    { code: '+61', label: '+61 (AU)' },
    { code: '+64', label: '+64 (NZ)' },
    { code: '+65', label: '+65 (SG)' },
    { code: '+81', label: '+81 (JP)' },
    { code: '+82', label: '+82 (KR)' },
    { code: '+86', label: '+86 (CN)' },
    { code: '+90', label: '+90 (TR)' },
    { code: '+91', label: '+91 (IN)' },
    { code: '+351', label: '+351 (PT)' },
    { code: '+353', label: '+353 (IE)' },
    { code: '+358', label: '+358 (FI)' },
    { code: '+359', label: '+359 (BG)' },
    { code: '+370', label: '+370 (LT)' },
    { code: '+371', label: '+371 (LV)' },
    { code: '+372', label: '+372 (EE)' },
    { code: '+380', label: '+380 (UA)' },
    { code: '+385', label: '+385 (HR)' },
    { code: '+420', label: '+420 (CZ)' },
    { code: '+421', label: '+421 (SK)' },
    { code: '+971', label: '+971 (AE)' },
  ];

  form = this.fb.group({
    firstName: ['', [Validators.required]],
    surname: ['', [Validators.required]],
    dateOfBirth: [null as Date | null, [Validators.required]],
    address: ['', [Validators.required]],
    phoneCountryCode: [this.countryCodes[0].code, [Validators.required]],
    phoneLocal: ['', [Validators.required, Validators.minLength(7), Validators.pattern(/^\d+$/)]],
    iban: ['', [Validators.required]],
  });

  get isEditMode(): boolean {
    return !!this.contact();
  }

  get title(): string {
    return this.isEditMode ? 'Edit Contact' : 'Add Contact';
  }

  private readonly validationMessages: Record<string, Record<string, string>> = {
    firstName: { required: 'First name is required.' },
    surname: { required: 'Surname is required.' },
    dateOfBirth: { required: 'Date of birth is required.' },
    phoneCountryCode: { required: 'Country code is required.' },
    phoneLocal: {
      required: 'Phone number is required.',
      minlength: 'Phone number must be at least 7 digits.',
      pattern: 'Phone number must contain digits only.',
    },
    address: { required: 'Address is required.' },
    iban: { required: 'IBAN is required.' },
  };

  errorMessage(name: string): string | null {
    const ctrl = this.form.get(name)!;

    if (!ctrl.touched || !ctrl.errors) {
      return null;
    }

    const messages = this.validationMessages[name] ?? {};
    const errorKey = Object.keys(ctrl.errors).find((k) => messages[k]);

    return errorKey ? messages[errorKey] : null;
  }

  constructor() {
    effect(() => {
      const contact = this.contact();
      this.serverError.set(null);
      if (contact) {
        const { countryCode, localNumber } = this.parsePhoneNumber(contact.phoneNumber);
        this.form.patchValue({
          firstName: contact.firstName,
          surname: contact.surname,
          dateOfBirth: this.parseDateStr(contact.dateOfBirth.split('T')[0]),
          address: contact.address,
          phoneCountryCode: countryCode,
          phoneLocal: localNumber,
          iban: contact.iban,
        });
      } else {
        this.form.reset({ phoneCountryCode: this.countryCodes[0].code });
      }
    });

    this.actions$
      .pipe(
        ofType(ContactActions.createContactSuccess, ContactActions.updateContactSuccess),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.serverError.set(null);
        this.saved.emit();
      });

    this.actions$
      .pipe(
        ofType(ContactActions.createContactFailure, ContactActions.updateContactFailure),
        takeUntilDestroyed(),
      )
      .subscribe(({ error }) => {
        this.serverError.set(error);
      });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.serverError.set(null);
    const value = this.form.getRawValue();
    const formValues = {
      firstName: value.firstName!,
      surname: value.surname!,
      dateOfBirth: value.dateOfBirth!.toLocaleDateString('en-CA'),
      address: value.address!,
      phoneNumber: value.phoneCountryCode! + value.phoneLocal!,
      iban: value.iban!,
    };

    const contact = this.contact();
    if (contact) {
      const original = {
        firstName: contact.firstName,
        surname: contact.surname,
        dateOfBirth: contact.dateOfBirth.split('T')[0],
        address: contact.address,
        phoneNumber: contact.phoneNumber,
        iban: contact.iban,
      };
      const request: UpdateContactRequest = {};
      for (const key of Object.keys(formValues) as (keyof typeof formValues)[]) {
        if (formValues[key] !== original[key]) request[key] = formValues[key];
      }
      this.store.dispatch(ContactActions.updateContact({ id: contact.id, request }));
    } else {
      this.store.dispatch(ContactActions.createContact({ request: formValues }));
    }
  }

  onCancel(): void {
    this.closed.emit();
  }

  private parseDateStr(dateStr: string): Date {
    const [year, month, day] = dateStr.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  private parsePhoneNumber(phone: string): { countryCode: string; localNumber: string } {
    for (const { code } of this.countryCodes) {
      if (phone.startsWith(code)) {
        return { countryCode: code, localNumber: phone.slice(code.length) };
      }
    }
    return { countryCode: '', localNumber: phone };
  }
}
