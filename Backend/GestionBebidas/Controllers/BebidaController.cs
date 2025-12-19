using FluentValidation;
using GestionBebidas.DB;
using GestionBebidas.DTO;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GestionBebidas.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BebidaController : ControllerBase
    {
        //contexto base de datos
        private BebidaContext _context;
        private IValidator<BebidaDto> _validator;

        //constructor
        public BebidaController(BebidaContext context, IValidator<BebidaDto> validator)
        {
            _context = context;
            _validator = validator;
        }

        [HttpPost]
        public async Task<ActionResult<BebidaDto>> Add(BebidaDto bebidaDto)
        {

            var validationResult = await _validator.ValidateAsync(bebidaDto);

            if (!validationResult.IsValid)
            {
                return BadRequest("No se pudo(backend) " + validationResult.Errors);
            }
            //creamos un objeto de la tabla 
            var bebida = new TablaBebidas
            {
                Nombre = bebidaDto.Nombre,
                Precio = bebidaDto.Precio
            };

            _context.Bebidas.Add(bebida); // agregamos a la tabla
            await _context.SaveChangesAsync(); // guardamos cambios
          
            return Ok("Bebida guardada "); // retornamos el objeto creado
        }


        [HttpGet]
        public async Task<ActionResult<List<TablaBebidas>>> Get()
        {
            //obtenemos la lista de bebidas de la base de datos
            var bebidas = await _context.Bebidas.ToListAsync();
            return Ok(bebidas);
        }

        [HttpDelete("{Id}")]
        public async Task<ActionResult> Delete(int Id)
        {
            var bebida = await _context.Bebidas.FindAsync(Id);

            if (bebida == null)
            {
                return NotFound("La bebida no existe");
            }

            _context.Bebidas.Remove(bebida);
            await _context.SaveChangesAsync();  
            return Ok("Bebida eliminada" + bebida);
        }
    }
}