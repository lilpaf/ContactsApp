namespace ContactsApp.Domain.Constants;

public static class ValidationConstants
{
    public const string DateOfBirthMustBeInPast = "Date of birth must be in the past.";
    public const string PhoneNumberInvalidFormat = "Phone number must be in international format (e.g. +35988270610) and between 7 and 15 digits.";
    public const string PhoneNumberPattern = @"^\+[1-9]\d{6,14}$";
    public const string FirstNameMaxLength = "First name must not exceed 100 characters.";
    public const string SurnameMaxLength = "Surname must not exceed 100 characters.";
    public const string AddressMaxLength = "Address must not exceed 300 characters.";
    public const string IbanInvalidLength = "IBAN must be between 15 and 34 characters.";
}