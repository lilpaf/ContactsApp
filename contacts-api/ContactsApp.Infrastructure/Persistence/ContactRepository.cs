using Microsoft.EntityFrameworkCore;
using PersonApp.Domain.Entities;
using PersonApp.Domain.Repositories;

namespace PersonApp.Infrastructure.Persistence;

public class ContactRepository(AppDbContext context) : IContactRepository
{
    public async Task<Contact?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
        => await context.Contacts.SingleOrDefaultAsync(x => x.Id == id, cancellationToken);

    public async Task<IReadOnlyList<Contact>> GetAllAsync(CancellationToken cancellationToken = default)
        => await context.Contacts.AsNoTracking().ToListAsync(cancellationToken);

    public async Task AddAsync(Contact contact, CancellationToken cancellationToken = default)
        => await context.Contacts.AddAsync(contact, cancellationToken);

    public void Remove(Contact contact)
        => context.Contacts.Remove(contact);

    public async Task SaveChangesAsync(CancellationToken cancellationToken = default)
        => await context.SaveChangesAsync(cancellationToken);
}
