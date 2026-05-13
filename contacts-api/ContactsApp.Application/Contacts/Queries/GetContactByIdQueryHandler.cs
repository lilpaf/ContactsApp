using MediatR;
using PersonApp.Domain.Repositories;

namespace PersonApp.Application.Contacts.Queries;

public class GetContactByIdQueryHandler(IContactRepository repository) : IRequestHandler<GetContactByIdQuery, ContactDto?>
{
    public async Task<ContactDto?> Handle(GetContactByIdQuery request, CancellationToken cancellationToken)
    {
        var contact = await repository.GetByIdAsync(request.Id, cancellationToken);

        if (contact == null) 
            return null;

        return new ContactDto(contact.Id, contact.FirstName, contact.Surname, contact.DateOfBirth, contact.Address, contact.PhoneNumber, contact.Iban);
    }
}
