using MediatR;
using PersonApp.Application.Exceptions;
using PersonApp.Domain.Repositories;

namespace PersonApp.Application.Contacts.Commands;

public class DeleteContactCommandHandler(IContactRepository repository) : IRequestHandler<DeleteContactCommand>
{
    public async Task Handle(DeleteContactCommand request, CancellationToken cancellationToken)
    {
        var contact = await repository.GetByIdAsync(request.Id, cancellationToken);

        if (contact != null)
        {
            repository.Remove(contact);
            await repository.SaveChangesAsync(cancellationToken);
        }
    }
}
