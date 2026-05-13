namespace PersonApp.API.Contracts;

public record UpdateContactRequest(
    string? FirstName = null,
    string? Surname = null,
    DateOnly? DateOfBirth = null,
    string? Address = null,
    string? PhoneNumber = null,
    string? Iban = null);