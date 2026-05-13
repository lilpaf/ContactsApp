import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { ContactService } from '../../services/contact.service';
import * as ContactActions from './contact.actions';
import { ApiError } from '../../models/api-error.model';

@Injectable()
export class ContactEffects {
  private readonly actions$ = inject(Actions);
  private readonly contactService = inject(ContactService);

  loadContacts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactActions.loadContacts),
      switchMap(() =>
        this.contactService.getAll().pipe(
          map((contacts) => ContactActions.loadContactsSuccess({ contacts })),
          catchError((error: ApiError) =>
            of(ContactActions.loadContactsFailure({ error: error.messages })),
          ),
        ),
      ),
    ),
  );

  createContact$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactActions.createContact),
      mergeMap(({ request }) =>
        this.contactService.create(request).pipe(
          mergeMap((id) =>
            this.contactService.getById(id).pipe(
              map((contact) => ContactActions.createContactSuccess({ contact })),
              catchError((error: ApiError) =>
                of(ContactActions.createContactFailure({ error: error.messages })),
              ),
            ),
          ),
          catchError((error: ApiError) =>
            of(ContactActions.createContactFailure({ error: error.messages })),
          ),
        ),
      ),
    ),
  );

  updateContact$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactActions.updateContact),
      mergeMap(({ id, request }) =>
        this.contactService.update(id, request).pipe(
          mergeMap(() =>
            this.contactService.getById(id).pipe(
              map((contact) => ContactActions.updateContactSuccess({ contact })),
              catchError((error: ApiError) =>
                of(ContactActions.updateContactFailure({ error: error.messages })),
              ),
            ),
          ),
          catchError((error: ApiError) =>
            of(ContactActions.updateContactFailure({ error: error.messages })),
          ),
        ),
      ),
    ),
  );

  deleteContact$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ContactActions.deleteContact),
      mergeMap(({ id }) =>
        this.contactService.delete(id).pipe(
          map(() => ContactActions.deleteContactSuccess({ id })),
          catchError((error: ApiError) =>
            of(ContactActions.deleteContactFailure({ error: error.messages })),
          ),
        ),
      ),
    ),
  );
}
