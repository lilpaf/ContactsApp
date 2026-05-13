using MediatR;
using PersonApp.Domain.Entities;
using PersonApp.Domain.Repositories;

namespace PersonApp.Application.Contacts.Commands;

public class CreateContactCommandHandler(IContactRepository repository) : IRequestHandler<CreateContactCommand, Guid>
{
    public async Task<Guid> Handle(CreateContactCommand request, CancellationToken cancellationToken)
    {
        var contact = new Contact(request.FirstName, request.Surname, request.DateOfBirth, request.Address, request.PhoneNumber, request.Iban);

        await repository.AddAsync(contact, cancellationToken);
        await repository.SaveChangesAsync(cancellationToken);

        return contact.Id;
    }
}
