const API = '/api/v1/contacts';

const day = 10;
const dobDate = new Date();
dobDate.setDate(day);
dobDate.setMonth(dobDate.getMonth() - 1);

const newContact = {
  firstName: 'Jane',
  surname: 'Cypress',
  dateOfBirth: dobDate,
  address: '42 Test Street, London',
  phoneCountryCode: '+44',
  phoneLocal: '7700900123',
  iban: 'GB82WEST12345698765432',
};

// Fills every field in the open contact form
function fillForm(data: typeof newContact) {
  cy.get('[data-testid="contact-dialog"]').should('be.visible');

  cy.get('[data-testid="input-firstName"]')
    .clear()
    .type(data.firstName)
    .should('have.value', data.firstName);
  cy.get('[data-testid="input-surname"]')
    .clear()
    .type(data.surname)
    .should('have.value', data.surname);

  cy.get('[data-testid="input-dob"] input').click();
  cy.get('button.p-datepicker-prev-button').click();
  cy.get(`td[aria-label="${day}"]`).click();
  cy.get('[data-testid="input-dob"] input').invoke('val').should('not.be.empty');

  cy.get('[data-testid="input-address"]')
    .clear()
    .type(data.address)
    .should('have.value', data.address);
  cy.get('[data-testid="select-phoneCountryCode"]')
    .select(data.phoneCountryCode)
    .should('have.value', data.phoneCountryCode);
  cy.get('[data-testid="input-phoneNumber"]')
    .clear()
    .type(data.phoneLocal)
    .should('have.value', data.phoneLocal);
  cy.get('[data-testid="input-iban"]').clear().type(data.iban).should('have.value', data.iban);
}

describe('Contacts Management (real backend)', () => {
  before(() => {
    // Ensure a clean slate: delete any leftover Jane Cypress contacts
    // For demo purpose only, ideally we will spin a new backend instance with an empty database
    cy.request(API).then((res) => {
      const leftovers = res.body.filter(
        (c: { firstName: string; surname: string }) =>
          c.firstName === newContact.firstName && c.surname === newContact.surname,
      );
      leftovers.forEach((c: { id: string }) => cy.request('DELETE', `${API}/${c.id}`));
    });
  });

  // Some of this test like the validation should be made with int tests for the demo task i just focused only on e2e test and i created a couple just to validate my logic
  describe('Validation', () => {
    beforeEach(() => cy.visit('/'));

    it('shows required-field errors on all fields when form is submitted empty', () => {
      cy.get('[data-testid="new-contact-btn"]').click();
      cy.get('[data-testid="contact-dialog"]').should('be.visible');

      cy.get('[data-testid="btn-save"]').click();

      cy.get('[data-testid="input-firstName"]').should('have.class', 'p-invalid');
      cy.get('[data-testid="input-surname"]').should('have.class', 'p-invalid');
      cy.get('[data-testid="input-dob"] input').should('have.class', 'p-invalid');
      cy.get('[data-testid="input-phoneNumber"]').should('have.class', 'p-invalid');
      cy.get('[data-testid="input-address"]').should('have.class', 'p-invalid');
      cy.get('[data-testid="input-iban"]').should('have.class', 'p-invalid');

      cy.contains('.p-error', 'First name is required.').should('be.visible');
      cy.contains('.p-error', 'Surname is required.').should('be.visible');
      cy.contains('.p-error', 'Date of birth is required.').should('be.visible');
      cy.contains('.p-error', 'Phone number is required.').should('be.visible');
      cy.contains('.p-error', 'Address is required.').should('be.visible');
      cy.contains('.p-error', 'IBAN is required.').should('be.visible');
    });

    it('clears the error for a field once it is filled', () => {
      cy.get('[data-testid="new-contact-btn"]').click();
      cy.get('[data-testid="btn-save"]').click();

      cy.get('[data-testid="input-firstName"]').should('have.class', 'p-invalid');
      cy.get('[data-testid="input-firstName"]').type('Jane');
      cy.get('[data-testid="input-firstName"]').should('not.have.class', 'p-invalid');
    });

    it('keeps the form open when only some fields are filled', () => {
      cy.get('[data-testid="new-contact-btn"]').click();
      cy.get('[data-testid="input-firstName"]').type('Jane');
      cy.get('[data-testid="btn-save"]').click();
      cy.get('[data-testid="contact-dialog"]').should('be.visible');
    });

    it('closes the form without saving when Cancel is clicked', () => {
      cy.get('[data-testid="new-contact-btn"]').click();
      cy.get('[data-testid="input-firstName"]').type('Jane');
      cy.get('[data-testid="btn-cancel"]').click();
      cy.get('[data-testid="contact-dialog"]').should('not.exist');
    });

    it('shows minlength error when phone number is too short', () => {
      cy.get('[data-testid="new-contact-btn"]').click();
      cy.get('[data-testid="input-phoneNumber"]').type('123').blur();
      cy.contains('.p-error', 'Phone number must be at least 7 digits.').should('be.visible');
    });

    it('shows pattern error when phone number contains non-digits', () => {
      cy.get('[data-testid="new-contact-btn"]').click();
      cy.get('[data-testid="input-phoneNumber"]').type('123abc456').blur();
      cy.contains('.p-error', 'Phone number must contain digits only.').should('be.visible');
    });
  });

  describe('Create', () => {
    beforeEach(() => cy.visit('/'));

    it('creates a contact and displays it in the table', () => {
      cy.get('[data-testid="new-contact-btn"]').click();
      fillForm(newContact);
      cy.get('[data-testid="btn-save"]').click();

      cy.get('[data-testid="contact-dialog"]').should('not.exist');
      cy.get('[data-testid="contact-row"]')
        .should('contain.text', newContact.firstName)
        .and('contain.text', newContact.surname);
    });
  });

  describe('Update', () => {
    beforeEach(() => cy.visit('/'));

    it('updates the phone number and reflects the change in the table', () => {
      cy.contains('[data-testid="contact-row"]', newContact.firstName)
        .find('[data-testid="edit-btn"]')
        .click();

      cy.get('[data-testid="contact-dialog"]').should('be.visible');

      cy.get('[data-testid="input-phoneNumber"]').clear().type('7700999999');
      cy.get('[data-testid="btn-save"]').click();

      cy.get('[data-testid="contact-dialog"]').should('not.exist');
      cy.contains('[data-testid="contact-row"]', newContact.firstName).should('be.visible');
    });
  });

  describe('Delete', () => {
    beforeEach(() => cy.visit('/'));

    it('cancels deletion and keeps the contact in the table', () => {
      cy.contains('[data-testid="contact-row"]', newContact.firstName)
        .find('[data-testid="delete-btn"]')
        .click();

      cy.get('[data-testid="confirm-dialog"]').should('be.visible');
      cy.get('[data-testid="btn-cancel-delete"]').click();
      cy.get('[data-testid="confirm-dialog"]').should('not.exist');
      cy.contains('[data-testid="contact-row"]', newContact.firstName).should('exist');
    });

    it('deletes the contact after confirming', () => {
      cy.contains('[data-testid="contact-row"]', newContact.firstName)
        .find('[data-testid="delete-btn"]')
        .click();

      cy.get('[data-testid="confirm-dialog"]').should('be.visible');
      cy.get('[data-testid="btn-confirm-delete"]').click();
      cy.get('[data-testid="confirm-dialog"]').should('not.exist');
      cy.contains('[data-testid="contact-row"]', newContact.firstName).should('not.exist');
    });
  });
});
