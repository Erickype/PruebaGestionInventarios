using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Shared.Pagination;
using TransactionsService.Data;
using TransactionsService.DTOs;
using TransactionsService.Models;
using TransactionsService.Services;

namespace TransactionsService.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TransactionsController : ControllerBase
{
    private readonly ITransactionRepository _repo;
    private readonly IMapper _mapper;
    private readonly IProductsClient _productsClient;

    public TransactionsController(ITransactionRepository repo, IMapper mapper, IProductsClient productsClient)
    {
        _repo = repo;
        _mapper = mapper;
        _productsClient = productsClient;
    }

    [HttpGet]
    public async Task<ActionResult<PagedResult<TransactionDto>>> GetAll(
        [FromQuery] TransactionFilterDto filter)
    {
        var result = await _repo.GetFilteredAsync(
            filter.ProductId,
            filter.Type,
            filter.DateFrom,
            filter.DateTo,
            filter.PageNumber,
            filter.PageSize);

        return Ok(new PagedResult<TransactionDto>
        {
            Items = _mapper.Map<IEnumerable<TransactionDto>>(result.Items),
            PageNumber = result.PageNumber,
            PageSize = result.PageSize,
            TotalItems = result.TotalItems
        });
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<TransactionDto>> GetById(Guid id)
    {
        var transaction = await _repo.GetByIdAsync(id);
        if (transaction is null) return NotFound();

        return Ok(_mapper.Map<TransactionDto>(transaction));
    }

    [HttpPost]
    public async Task<ActionResult<TransactionDto>> Create([FromBody] TransactionCreateDto dto)
    {
        // Validar venta (decrementar stock)
        if (dto.Type == TransactionType.Sale)
        {
            var (success, _, error) = await _productsClient.CheckAndDecrementStockAsync(dto.ProductId, dto.Quantity);
            if (!success)
            {
                return BadRequest(new { message = "Sale rejected", error });
            }
        }

        // Si es compra, primero persistimos y luego incrementamos stock
        if (dto.Type == TransactionType.Purchase)
        {
            var (success, _, error) = await _productsClient.IncrementStockAsync(dto.ProductId, dto.Quantity);
            if (!success)
            {
                return BadRequest(new { message = "Purchase rejected", error });
            }
        }

        var transaction = _mapper.Map<Transaction>(dto);
        await _repo.AddAsync(transaction);

        return CreatedAtAction(nameof(GetById), new { id = transaction.Id }, _mapper.Map<TransactionDto>(transaction));
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var transaction = await _repo.GetByIdAsync(id);
        if (transaction is null) return NotFound();

        await _repo.DeleteAsync(id);
        return NoContent();
    }   
}