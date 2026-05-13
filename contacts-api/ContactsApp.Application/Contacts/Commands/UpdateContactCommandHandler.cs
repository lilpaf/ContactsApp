using MediatR;
using PersonApp.Application.Exceptions;
using PersonApp.Domain.Repositories;

namespace PersonApp.Application.Contacts.Commands;

public class UpdateContactCommandHandler(IContactRepository repository) : IRequestHandler<UpdateContactCommand>
{
    public async Task Handle(UpdateContactCommand request, CancellationToken cancellationToken)
    {
        var contact = await repository.GetByIdAsync(request.Id, cancellationToken)
            ?? throw new ItemNotFoundException("Contact not found");

        if (request.FirstName != null || request.Surname != null)
            contact.Rename(request.FirstName ?? contact.FirstName, request.Surname ?? contact.Surname);

        if (request.DateOfBirth != null)
            contact.CorrectDateOfBirth(request.DateOfBirth.Value);

        if (request.Address != null)
            contact.Relocate(request.Address);

        if (request.PhoneNumber != null)
            contact.ChangePhoneNumber(request.PhoneNumber);

        if (request.Iban != null)
            contact.ChangeBankAccount(request.Iban);

        await repository.SaveChangesAsync(cancellationToken);
    }
}
