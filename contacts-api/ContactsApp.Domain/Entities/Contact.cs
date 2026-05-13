using ContactsApp.Domain.Constants;
using ContactsApp.Domain.Exceptions;
using System.Text.RegularExpressions;

namespace PersonApp.Domain.Entities;

public partial class Contact
{
    public Guid Id { get; private set; }
    public string FirstName { get; private set; } = default!;
    public string Surname { get; private set; } = default!;
    public DateOnly DateOfBirth { get; private set; }
    public string Address { get; private set; } = default!;
    public string PhoneNumber { get; private set; } = default!;
    public string Iban { get; private set; } = default!;

    private Contact() { } // EF Core constructor

    public Contact(string firstName, string surname, DateOnly dateOfBirth, string address, string phoneNumber, string iban)
    {
        Id = Guid.NewGuid();
        Rename(firstName, surname);
        CorrectDateOfBirth(dateOfBirth);
        Relocate(address);
        ChangePhoneNumber(phoneNumber);
        ChangeBankAccount(iban);
    }

    public void Rename(string firstName, string surname)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(firstName);
        ArgumentException.ThrowIfNullOrWhiteSpace(surname);

        if (firstName.Trim().Length > 100)
            throw new DomainException(ValidationConstants.FirstNameMaxLength);
        if (surname.Trim().Length > 100)
            throw new DomainException(ValidationConstants.SurnameMaxLength);

        FirstName = firstName.Trim();
        Surname = surname.Trim();
    }

    public void CorrectDateOfBirth(DateOnly dateOfBirth)
    {
        if (dateOfBirth >= DateOnly.FromDateTime(DateTime.UtcNow))
            throw new DomainException(ValidationConstants.DateOfBirthMustBeInPast);

        DateOfBirth = dateOfBirth;
    }

    public void Relocate(string address)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(address);

        if (address.Trim().Length > 300)
            throw new DomainException(ValidationConstants.AddressMaxLength);

        Address = address.Trim();
    }

    public void ChangePhoneNumber(string phoneNumber)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(phoneNumber);

        if (!PhoneNumberRegex().IsMatch(phoneNumber.Trim()))
            throw new DomainException(ValidationConstants.PhoneNumberInvalidFormat);

        PhoneNumber = phoneNumber.Trim();
    }

    public void ChangeBankAccount(string iban)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(iban);

        var normalized = iban.Trim().Replace(" ", "").ToUpperInvariant();

        if (normalized.Length < 15 || normalized.Length > 34)
            throw new DomainException(ValidationConstants.IbanInvalidLength);

        Iban = normalized;
    }

    [GeneratedRegex(ValidationConstants.PhoneNumberPattern)]
    private static partial Regex PhoneNumberRegex();
}