using MediatR;

namespace PersonApp.Application.Contacts.Queries;

public record GetContactByIdQuery(Guid Id) : IRequest<ContactDto?>;
