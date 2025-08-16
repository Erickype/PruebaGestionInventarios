using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using TransactionsService.Data;
using TransactionsService.DTOs;
using TransactionsService.Models;

namespace TransactionsService.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TransactionsController : ControllerBase
{
    private readonly ITransactionRepository _repo;
    private readonly IMapper _mapper;

    public TransactionsController(ITransactionRepository repo, IMapper mapper)
    {
        _repo = repo;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TransactionDto>>> GetAll()
    {
        var transactions = await _repo.GetAllAsync();
        return Ok(_mapper.Map<IEnumerable<TransactionDto>>(transactions));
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
        var transaction = _mapper.Map<Transaction>(dto);
        await _repo.AddAsync(transaction);

        var result = _mapper.Map<TransactionDto>(transaction);
        return CreatedAtAction(nameof(GetById), new { id = transaction.Id }, result);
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