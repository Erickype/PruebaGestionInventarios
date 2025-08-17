using Microsoft.EntityFrameworkCore;
using TransactionsService.Data;
using TransactionsService.Profiles;
using TransactionsService.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// PostgreSQL
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("Default")));
//builder.Services.AddDbContext<AppDbContext>(options => options.UseInMemoryDatabase("InMemoryDatabase"));

builder.Services.AddHttpClient<IProductsClient, ProductsClient>(client =>
{
    // URL del microservicio de productos (ajusta seg�n tu Docker compose o settings)
    client.BaseAddress = new Uri(builder.Configuration["Services:Products:BaseUrl"]!);
});

// Repositorio
builder.Services.AddScoped<ITransactionRepository, TransactionRepository>();

// AutoMapper
builder.Services.AddAutoMapper(cfg => cfg.AddProfile<TransactionProfile>());

// API
builder.Services.AddControllers();

//CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngClient", policy =>
    {
        policy
            .WithOrigins("http://localhost:4200") // Cambia al origen de tu frontend
            .AllowAnyMethod()
            .AllowAnyHeader();
    });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors("AllowAngClient");
app.MapControllers();

app.Run();