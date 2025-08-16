using Microsoft.EntityFrameworkCore;
using TransactionsService.Models;

namespace TransactionsService.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) {}

    public DbSet<Transaction> Transactions => Set<Transaction>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Transaction>(entity =>
        {
            entity.ToTable("transactions");

            entity.HasKey(t => t.Id);

            entity.Property(t => t.Type)
                .HasConversion<string>()
                .IsRequired();

            entity.Property(t => t.Quantity)
                .IsRequired();

            entity.Property(t => t.UnitPrice)
                .HasColumnType("decimal(12,2)");

            entity.Property(t => t.TotalPrice)
                .HasColumnType("decimal(14,2)");

            entity.Property(t => t.Date)
                .HasDefaultValueSql("now()");

            entity.Property(t => t.CreatedAt)
                .HasDefaultValueSql("now()");
        });
    }
}