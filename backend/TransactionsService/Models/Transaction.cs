using System.ComponentModel.DataAnnotations;

namespace TransactionsService.Models;

public enum TransactionType
{
    Purchase = 1,
    Sale = 2
}

public class Transaction
{
    [Key]
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTime Date { get; set; } = DateTime.UtcNow;

    public TransactionType Type { get; set; }

    public Guid ProductId { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal TotalPrice { get; set; }
    public string? Detail { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}