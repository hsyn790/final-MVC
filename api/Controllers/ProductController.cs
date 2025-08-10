using api.Models;
using api.Settings;
using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;

namespace api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductController : ControllerBase
{
    #region Db and Token Settings
    private readonly IMongoCollection<Product> _collection;

    // constructor - dependency injections
    public ProductController(IMongoClient client, IMongoDbSettings dbSettings)
    {
        var dbName = client.GetDatabase(dbSettings.DatabaseName);
        _collection = dbName.GetCollection<Product>("product");
    }
    #endregion

    // [HttpPost("register")]
    // public ActionResult<Product> Register(Product productInput)
    // {
        
    // }

}
