namespace TransactionsService.Services;

public interface IProductsClient
{
    Task<(bool Success, int NewStock, string? ErrorMessage)> 
        CheckAndDecrementStockAsync(Guid productId, int quantity, CancellationToken cancellationToken = default);

    Task<(bool Success, int NewStock, string? ErrorMessage)> 
        IncrementStockAsync(Guid productId, int quantity, CancellationToken cancellationToken = default);
}