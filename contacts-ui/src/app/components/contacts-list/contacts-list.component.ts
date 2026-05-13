import { Component, inject, signal, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { ContactFormComponent } from '../contacts-form/contacts-form.component';
import * as ContactActions from '../../state/contacts/contact.actions';
import { selectAllContacts, selectContactsLoading } from '../../state/contacts/contact.selectors';
import { Contact } from '../../models/contact.model';

@Component({
  selector: 'contacts-list',
  standalone: true,
  imports: [
    ButtonModule,
    TableModule,
    DialogModule,
    ToastModule,
    ProgressSpinnerModule,
    ContactFormComponent,
  ],
  templateUrl: './contacts-list.component.html',
})
export class ContactListComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly messageService = inject(MessageService);

  contacts = toSignal(this.store.select(selectAllContacts), { initialValue: [] as Contact[] });
  loading = toSignal(this.store.select(selectContactsLoading), { initialValue: false });

  formVisible = signal(false);
  selectedContact = signal<Contact | null>(null);

  deleteTarget = signal<Contact | null>(null);

  ngOnInit(): void {
    this.store.dispatch(ContactActions.loadContacts());
  }

  openCreateForm(): void {
    this.selectedContact.set(null);
    this.formVisible.set(true);
  }

  openEditForm(contact: Contact): void {
    this.selectedContact.set(contact);
    this.formVisible.set(true);
  }

  confirmDelete(contact: Contact): void {
    this.deleteTarget.set(contact);
  }

  cancelDelete(): void {
    this.deleteTarget.set(null);
  }

  executeDelete(): void {
    const contact = this.deleteTarget();
    if (!contact) return;
    this.store.dispatch(ContactActions.deleteContact({ id: contact.id }));
    this.deleteTarget.set(null);
    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Contact deleted successfully.',
    });
  }

  onFormSaved(): void {
    this.formVisible.set(false);
    this.selectedContact.set(null);
    this.messageService.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Contact saved successfully.',
    });
  }

  onFormClose(): void {
    this.formVisible.set(false);
    this.selectedContact.set(null);
  }
}
