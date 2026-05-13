using PersonApp.Application.Abstractions;

namespace PersonApp.Application.Contacts.Commands;

public record CreateContactCommand(
    string FirstName,
    string Surname,
    DateOnly DateOfBirth,
    string Address,
    string PhoneNumber,
    string Iban) : ICommand<Guid>;
