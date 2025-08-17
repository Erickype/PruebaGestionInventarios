using Microsoft.EntityFrameworkCore;
using ProductService.Data;
using ProductService.Profiles;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.   
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

//Mapper    
builder.Services.AddAutoMapper(cfg => cfg.AddProfile<ProductProfile>());

//Controllers
builder.Services.AddControllers();

//DB
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("Default")));
//builder.Services.AddDbContext<AppDbContext>(options => options.UseInMemoryDatabase("InMemoryDatabase"));

//DI
builder.Services.AddScoped<IProductRepository, ProductRepository>();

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

//PrepareInMemDb
//PrepareDb.PreparePopulation(app);

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors("AllowAngClient");
app.MapControllers();

app.Run();
