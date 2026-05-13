using MediatR;
using PersonApp.Domain.Repositories;

namespace PersonApp.Application.Contacts.Queries;

public class GetAllContactsQueryHandler(IContactRepository repository) : IRequestHandler<GetAllContactsQuery, IReadOnlyList<ContactDto>>
{
    public async Task<IReadOnlyList<ContactDto>> Handle(GetAllContactsQuery request, CancellationToken cancellationToken)
    {
        var contacts = await repository.GetAllAsync(cancellationToken);

        return contacts
            .Select(c => new ContactDto(c.Id, c.FirstName, c.Surname, c.DateOfBirth, c.Address, c.PhoneNumber, c.Iban))
            .ToList();
    }
}
