using TransactionsService.DTOs;

namespace TransactionsService.Services;

public class ProductsClient: IProductsClient
{
    private readonly HttpClient _http;

    public ProductsClient(HttpClient http)
    {
        _http = http;
    }

    public async Task<(bool Success, int NewStock, string? ErrorMessage)> 
        CheckAndDecrementStockAsync(Guid productId, int quantity, CancellationToken cancellationToken = default)
    {
        var response = await _http.PostAsJsonAsync<string>(
            $"/api/products/{productId}/check-decrement/{quantity}","",cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            var error = await response.Content.ReadAsStringAsync(cancellationToken);
            return (false, 0, error);
        }

        var result = await response.Content.ReadFromJsonAsync<StockAdjustmentResult>(cancellationToken: cancellationToken);
        return (result?.Success ?? false, result?.NewStock ?? 0, result?.FailureReason);
    }

    public async Task<(bool Success, int NewStock, string? ErrorMessage)> 
        IncrementStockAsync(Guid productId, int quantity, CancellationToken cancellationToken = default)
    {
        var response = await _http.PostAsJsonAsync<string>(
            $"/api/products/{productId}/increment/{quantity}", "",
            cancellationToken);

        if (!response.IsSuccessStatusCode)
        {
            var error = await response.Content.ReadAsStringAsync(cancellationToken);
            return (false, 0, error);
        }

        var result = await response.Content.ReadFromJsonAsync<StockAdjustmentResult>(cancellationToken: cancellationToken);
        return (result?.Success ?? false, result?.NewStock ?? 0, result?.FailureReason);
    }
    
    public async Task<ProductDto?> GetProductByIdAsync(Guid productId, CancellationToken cancellationToken = default)
    {
        var response = await _http.GetAsync($"/api/products/{productId}", cancellationToken);
        if (!response.IsSuccessStatusCode)
            return null;
        return await response.Content.ReadFromJsonAsync<ProductDto>(cancellationToken: cancellationToken);
    }

}

internal record StockAdjustmentResult(bool Success, int NewStock, string? FailureReason);