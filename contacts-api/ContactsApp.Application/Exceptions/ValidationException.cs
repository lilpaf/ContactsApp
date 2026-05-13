namespace PersonApp.Application.Exceptions;

public class ValidationException(List<ValidationError> errors) : Exception("One or more validation errors occurred.")
{
    public IReadOnlyList<ValidationError> Errors { get; } = errors;
}