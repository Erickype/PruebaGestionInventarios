using Microsoft.EntityFrameworkCore;
using TransactionsService.Models;

namespace TransactionsService.Data;

public class TransactionRepository : ITransactionRepository
{
    private readonly AppDbContext _db;

    public TransactionRepository(AppDbContext db)
    {
        _db = db;
    }

    public async Task<Transaction?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return await _db.Transactions.FindAsync(new object?[] { id }, cancellationToken);
    }

    public async Task<IReadOnlyList<Transaction>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _db.Transactions.AsNoTracking().ToListAsync(cancellationToken);
    }

    public async Task AddAsync(Transaction transaction, CancellationToken cancellationToken = default)
    {
        _db.Transactions.Add(transaction);
        await _db.SaveChangesAsync(cancellationToken);
    }

    public async Task DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var entity = await _db.Transactions.FindAsync(new object?[] { id }, cancellationToken);
        if (entity != null)
        {
            _db.Transactions.Remove(entity);
            await _db.SaveChangesAsync(cancellationToken);
        }
    }
}