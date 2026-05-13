using PersonApp.Domain.Entities;

namespace PersonApp.Domain.Repositories;

public interface IContactRepository
{
    Task<Contact?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Contact>> GetAllAsync(CancellationToken cancellationToken = default);
    Task AddAsync(Contact contact, CancellationToken cancellationToken = default);
    void Remove(Contact contact);
    Task SaveChangesAsync(CancellationToken cancellationToken = default);
}
