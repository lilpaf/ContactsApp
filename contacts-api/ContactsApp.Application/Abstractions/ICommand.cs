using MediatR;

namespace PersonApp.Application.Abstractions;

public interface ICommandBase;

public interface ICommand : IRequest, ICommandBase;

public interface ICommand<TResponse> : IRequest<TResponse>, ICommandBase;