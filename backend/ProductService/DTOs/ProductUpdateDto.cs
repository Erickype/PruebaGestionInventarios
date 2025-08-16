namespace ProductService.DTOs;

public class ProductUpdateDto
{
    public Guid Id { get; set; }
    public string Name { get; set; } = null!;
    public string? Description { get; set; }
    public string Category { get; set; } = null!;
    public string? ImageUrl { get; set; }

    public decimal Price { get; set; }
    public int Stock { get; set; }
}