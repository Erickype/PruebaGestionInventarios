using ProductService.Models;

namespace ProductService.Data;

public static class PrepareDb
{
    public static void PreparePopulation(IApplicationBuilder app)
    {
        using var scope = app.ApplicationServices.CreateScope();
        SeedData(scope.ServiceProvider.GetService<AppDbContext>());
    }
    
    private static void SeedData(AppDbContext? db)
    {
        if (!db!.Products.Any())
        {
            Console.WriteLine("Seeding data...");
            db.Products.AddRange(
                new Product()
                {
                    Id = Guid.NewGuid(),
                    Name = "Milk",
                    Description = "Milk des milk",
                    Price = 100,
                    Category = "Lactose",
                    ImageUrl = "https://cdn2.notco.com/uploads/products/_480x640_fit_center-center_85_none/239021/1000x1000-chocolcate-notmilk.webp",
                    CreatedAt = DateTime.Now,
                    UpdatedAt = DateTime.Now,
                    Stock = 100
                },new Product()
                {
                    Id = Guid.NewGuid(),
                    Name = "Potato",
                    Description = "White potatoes",
                    Price = 10,
                    Category = "Tuberculous",
                    ImageUrl = "https://t3.ftcdn.net/jpg/06/41/44/72/360_F_641447288_fdv334smXasb6Wc8m0RdeZpeQNMjkaDs.jpg",
                    CreatedAt = DateTime.Now,
                    UpdatedAt = DateTime.Now,
                    Stock = 1000
                },new Product()
                {
                    Id = Guid.NewGuid(),
                    Name = "Cereal",
                    Description = "Colorful Cereal",
                    Price = 50,
                    Category = "Cereals",
                    ImageUrl = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx_PlRXZGXuMgowc7_obMDRyFP0b6DVvnNng&s",
                    CreatedAt = DateTime.Now,
                    UpdatedAt = DateTime.Now,
                    Stock = 100
                });
            
            db.SaveChanges();
        }
        else
        {
            Console.WriteLine("DB has already been seed");
        }
    }
}