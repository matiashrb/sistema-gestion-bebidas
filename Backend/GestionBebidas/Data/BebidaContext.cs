using Microsoft.EntityFrameworkCore;

namespace GestionBebidas.DB
{
    public class BebidaContext : DbContext
    {
        public BebidaContext(DbContextOptions<BebidaContext> options) : base(options)
        {
        }
        public DbSet<TablaBebidas> Bebidas { get; set; }
    }
}
