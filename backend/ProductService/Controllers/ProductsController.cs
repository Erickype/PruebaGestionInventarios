using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using ProductService.Data;
using ProductService.DTOs;
using ProductService.Models;
using Shared.Pagination;

namespace ProductService.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IProductRepository _repo;
    private readonly IMapper _mapper;

    public ProductsController(IProductRepository repo, IMapper mapper)
    {
        _repo = repo;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<ProductDto>>> GetAll(
        [FromQuery] ProductFilterDto filter)
    {
        var result = await _repo.GetFilteredAsync(
            filter.Name,
            filter.Category,
            filter.MinPrice,
            filter.MaxPrice,
            filter.InStock,
            filter.PageNumber,
            filter.PageSize);

        return Ok(new PagedResult<ProductDto>
        {
            Items = _mapper.Map<IEnumerable<ProductDto>>(result.Items),
            PageNumber = result.PageNumber,
            PageSize = result.PageSize,
            TotalItems = result.TotalItems
        });
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<ProductDto>> GetById(Guid id)
    {
        var product = await _repo.GetByIdAsync(id);
        if (product is null) return NotFound();

        return Ok(_mapper.Map<ProductDto>(product));
    }

    [HttpPost]
    public async Task<ActionResult<ProductDto>> Create([FromBody] ProductCreateDto dto)
    {
        var product = _mapper.Map<Product>(dto);
        await _repo.AddAsync(product);

        var result = _mapper.Map<ProductDto>(product);
        return CreatedAtAction(nameof(GetById), new { id = product.Id }, result);
    }

    [HttpPut("{id:guid}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] ProductUpdateDto dto)
    {
        if (id != dto.Id) return BadRequest("ID mismatch");

        var product = await _repo.GetByIdAsync(id);
        if (product is null) return NotFound();

        _mapper.Map(dto, product);
        await _repo.UpdateAsync(product);

        return NoContent();
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var product = await _repo.GetByIdAsync(id);
        if (product is null) return NotFound();

        await _repo.DeleteAsync(id);
        return NoContent();
    }

    [HttpPost("{id:guid}/check-decrement/{quantity:int}")]
    public async Task<IActionResult> CheckAndDecrementStock(Guid id, int quantity)
    {
        var product = await _repo.GetByIdAsync(id);
        if (product is null) return NotFound("Product not found");

        if (product.Stock < quantity)
        {
            return BadRequest(new { success = false, failureReason = "Not enough stock" });
        }

        product.Stock -= quantity;
        await _repo.UpdateAsync(product);

        return Ok(new { success = true, newStock = product.Stock });
    }

    [HttpPost("{id:guid}/increment/{quantity:int}")]
    public async Task<IActionResult> IncrementStock(Guid id, int quantity)
    {
        var product = await _repo.GetByIdAsync(id);
        if (product is null) return NotFound("Product not found");

        product.Stock += quantity;
        await _repo.UpdateAsync(product);

        return Ok(new { success = true, newStock = product.Stock });
    }

}