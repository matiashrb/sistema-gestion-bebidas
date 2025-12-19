using FluentValidation;
using GestionBebidas.DTO;

namespace GestionBebidas.Validacion
{
    public class InsertarBebidaValidacion : AbstractValidator<BebidaDto>
    {
        public InsertarBebidaValidacion()
        {
            RuleFor(x => x.Nombre)
                .NotEmpty().WithMessage("El nombre de la bebida no puede estar vacío.")
                .MaximumLength(100).WithMessage("El nombre de la bebida no puede exceder los 20 caracteres.");
            RuleFor(x => x.Precio)
                .GreaterThan(0).WithMessage("El precio de la bebida debe ser mayor que cero.");
        }
    }
}
