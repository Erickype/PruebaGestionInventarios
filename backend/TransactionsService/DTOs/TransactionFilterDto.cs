using TransactionsService.Models;

namespace TransactionsService.DTOs;

public class TransactionFilterDto
{
    public Guid? ProductId { get; set; }
    public TransactionType? Type { get; set; }
    public DateTime? DateFrom { get; set; }
    public DateTime? DateTo { get; set; }

    public int PageNumber { get; set; } = 1;
    public int PageSize { get; set; } = 10;
}