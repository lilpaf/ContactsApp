using ContactsApp.Domain.Constants;
using FluentValidation;

namespace PersonApp.Application.Contacts.Commands;

public class UpdateContactCommandValidator : AbstractValidator<UpdateContactCommand>
{
    public UpdateContactCommandValidator()
    {
        RuleFor(x => x.Id).NotEmpty();

        RuleFor(x => x.FirstName).NotEmpty().MaximumLength(100)
            .WithMessage(ValidationConstants.FirstNameMaxLength)
            .When(x => x.FirstName != null);

        RuleFor(x => x.Surname).NotEmpty().MaximumLength(100)
            .WithMessage(ValidationConstants.SurnameMaxLength)
            .When(x => x.Surname != null);

        RuleFor(x => x.DateOfBirth).Must(x => x < DateOnly.FromDateTime(DateTime.UtcNow))
            .WithMessage(ValidationConstants.DateOfBirthMustBeInPast)
            .When(x => x.DateOfBirth != null);

        RuleFor(x => x.Address).NotEmpty().MaximumLength(300)
            .WithMessage(ValidationConstants.AddressMaxLength)
            .When(x => x.Address != null);

        RuleFor(x => x.PhoneNumber).NotEmpty()
            .Matches(ValidationConstants.PhoneNumberPattern)
            .WithMessage(ValidationConstants.PhoneNumberInvalidFormat)
            .When(x => x.PhoneNumber != null);

        RuleFor(x => x.Iban).NotEmpty().MinimumLength(15).MaximumLength(34)
            .WithMessage(ValidationConstants.IbanInvalidLength)
            .When(x => x.Iban != null);
    }
}
