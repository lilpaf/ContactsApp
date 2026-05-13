using Microsoft.EntityFrameworkCore;
using PersonApp.Domain.Entities;

namespace PersonApp.Infrastructure.Persistence;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Contact> Contacts => Set<Contact>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Contact>(entity =>
        {
            entity.HasKey(p => p.Id);
            entity.Property(p => p.FirstName).HasMaxLength(100).IsRequired();
            entity.Property(p => p.Surname).HasMaxLength(100).IsRequired();
            entity.Property(p => p.DateOfBirth).IsRequired();
            entity.Property(p => p.Address).HasMaxLength(300).IsRequired();
            entity.Property(p => p.PhoneNumber).HasMaxLength(20).IsRequired();
            entity.Property(p => p.Iban).HasMaxLength(34).IsRequired();
        });
    }
}
