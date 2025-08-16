using Microsoft.EntityFrameworkCore;
using TransactionsService.Data;
using TransactionsService.Profiles;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// PostgreSQL
/*builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("Default")));*/
builder.Services.AddDbContext<AppDbContext>(options => options.UseInMemoryDatabase("InMemoryDatabase"));


// Repositorio
builder.Services.AddScoped<ITransactionRepository, TransactionRepository>();

// AutoMapper
builder.Services.AddAutoMapper(cfg => cfg.AddProfile<TransactionProfile>());

// API
builder.Services.AddControllers();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.MapControllers();

app.Run();