using PersonApp.Application.Abstractions;

namespace PersonApp.Application.Contacts.Commands;

public record UpdateContactCommand(
    Guid Id,
    string? FirstName = null,
    string? Surname = null,
    DateOnly? DateOfBirth = null,
    string? Address = null,
    string? PhoneNumber = null,
    string? Iban = null) : ICommand;
