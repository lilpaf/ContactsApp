namespace PersonApp.Application.Exceptions;

public record ValidationError(string PropertyName, string ErrorMessage);