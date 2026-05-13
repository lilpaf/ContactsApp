using MediatR;

namespace PersonApp.Application.Contacts.Queries;

public record GetAllContactsQuery : IRequest<IReadOnlyList<ContactDto>>;
