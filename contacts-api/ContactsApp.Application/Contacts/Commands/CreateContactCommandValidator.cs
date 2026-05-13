using ContactsApp.Domain.Constants;
using FluentValidation;

namespace PersonApp.Application.Contacts.Commands;

public class CreateContactCommandValidator : AbstractValidator<CreateContactCommand>
{
    public CreateContactCommandValidator()
    {
        RuleFor(x => x.FirstName).NotEmpty().MaximumLength(100)
            .WithMessage(ValidationConstants.FirstNameMaxLength);
        RuleFor(x => x.Surname).NotEmpty().MaximumLength(100)
            .WithMessage(ValidationConstants.SurnameMaxLength);
        RuleFor(x => x.DateOfBirth).Must(x => x < DateOnly.FromDateTime(DateTime.UtcNow))
            .WithMessage(ValidationConstants.DateOfBirthMustBeInPast);
        RuleFor(x => x.Address).NotEmpty().MaximumLength(300)
            .WithMessage(ValidationConstants.AddressMaxLength);
        RuleFor(x => x.PhoneNumber).NotEmpty()
            .Matches(ValidationConstants.PhoneNumberPattern)
            .WithMessage(ValidationConstants.PhoneNumberInvalidFormat);
        RuleFor(x => x.Iban).NotEmpty().MinimumLength(15).MaximumLength(34)
            .WithMessage(ValidationConstants.IbanInvalidLength);
    }
}
